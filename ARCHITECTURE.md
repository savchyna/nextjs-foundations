# Vercel Swag Store

## Next.js Foundations certification architecture

The starter uses Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4 and the App Router. Cache Components are already enabled in next.config.ts. This guide covers the three required pages and a shared cart drawer.

## Where code belongs

Routes compose features. Shared UI components have no store-specific dependencies. Navigation is part of `Header`; the search layout keeps the form mounted across query changes.

```text
src/
  app/                     Routes, metadata, loading and error boundaries
    products/[slug]/       Product details and product-specific missing state
    search/                Persistent layout and URL-driven results
  components/
    layout/                Header (including navigation) and footer
    ui/                    Shared controls, drawer, quantity selector and skeleton
  constants/               Cookie, catalog and social-link constants
  features/
    home/                  Hero, promotions and featured products
    products/              Cards, grid, purchase panel and stock indicator
    cart/                  Session, queries, actions, validation and bag UI
    search/                Filters, results, debounce hook and search queries
  lib/
    api/                   Server-only API client and response validation
    utils/                 Currency and class name helpers
```

Product detail imagery and descriptive information are rendered directly by `app/products/[slug]/page.tsx`. The reusable quantity selector is in `components/ui`.

## Store API

[Official API reference](https://vercel-swag-store-api.vercel.app/api/docs#description/quick-start) · Base URL `https://vercel-swag-store-api.vercel.app/api`

In `.env.local`, set `ENDPOINT_API_URL` to the base URL and `SECRET_BYPASS_TOKEN` to the assignment credential. The names are documented with empty values in `.env.example`. Keep both variables server-only. `src/lib/api/client.ts` imports `server-only`, validates URLs against the configured store origin and attaches `x-vercel-protection-bypass` to every request. Never include the credential in browser code, logs or Git.

Check HTTP status and the JSON success flag, then read the data field. This storefront does not use pagination metadata. Preserve the `x-cart-token` response header for cart creation. Non-JSON or invalid API responses become a gateway error; a 403 usually points to configuration and a 422 to validation. Only a missing product should trigger the product page's `notFound()`.

| Read relative to the base URL                          | How to use it                                                                                                          |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `GET /products?featured=true&limit=6`                  | Render six featured cards. Verify the catalog supplies at least six.                                                   |
| `GET /products/{slug}`                                 | Link by slug and use the returned product ID for cart operations. Both ID and slug are accepted for details and stock. |
| `GET /products/{slug}/stock`                           | Subtract units already in the cart to calculate remaining availability; use inStock and lowStock for status.           |
| `GET /promotions`                                      | Render one randomly selected active offer using title, description, discountPercent and code.                          |
| `GET /categories`                                      | Display name and use slug as the filter value.                                                                         |
| `GET /products?search=shirt&category=clothing&limit=6` | Example filtered request. Omit empty filters and use actual category slugs.                                            |
| `GET /store/config`                                    | Optional configuration endpoint; this app currently defines metadata and social links locally.                         |

Products expose an images array. Use the first URL for the card, handle missing images and allow the observed image hosts in Next Image remotePatterns. Prices and totals are integer USD cents. Divide by 100 at display time only, so 2800 renders as $28.00.

## What loads when

| Area           | Data and rendering decision                                                                                                                                                                        | What the visitor sees while waiting                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Shared layout  | Prerender logo, home and search links, footer copyright and year. Read the cart cookie below its own Suspense boundary.                                                                            | Navigation stays usable while cart data loads.                                                       |
| Home           | Prerender headline, description, CTA and visual. Cache featured products with `'use cache'`. Render at least six linked cards with image, name and price.                                          | Reserve space for the live promotion in a separate Suspense boundary.                                |
| Product        | Resolve async params under Suspense for unknown slugs. Reuse a cached product query for the large image, description, formatted price, name and metadata. Return notFound() for unknown products.  | Show loading text, then keep product information visible while live stock loads.                     |
| Purchase panel | Read stock outside cached functions on each request. Subtract the cart quantity and pass the remaining availability to the client form and stock display. Hide purchase controls when none remain. | Keep product information visible while stock loads. Show an error if availability cannot be checked. |
| Search         | Read async searchParams inside a child under Suspense. Cache categories. Filter on the server using the submitted URL.                                                                             | Show loading text while results change, then cards or an empty message.                              |

Featured products and categories use the hours cache profile. Product details use Next.js `'use cache'` and are also wrapped in React `cache()` for request-level deduplication. Stock, promotions, search results and cart reads are not placed in the shared cache. Keep stock out of the cached product model: it is a changing snapshot, so read it again before increasing a cart quantity.

Define root title, description and Open Graph defaults. Override metadata for home and search. Use generateMetadata for product pages and include the product image. Reuse common Open Graph fields when overriding nested metadata.

## Cart flow

The API owns cart contents and totals. The browser holds only an opaque token in an HTTP-only session cookie with SameSite=Lax, path / and Secure in production. Omit expiry and max age. The upstream token expires after 24 hours of inactivity.

1. With no cookie, render an empty cart without calling the API. On the first add, the `changeCart` Server Action calls `POST /cart/create`, reads the **x-cart-token** response header and sets the cookie. Send that token as **x-cart-token** on all subsequent cart requests, alongside the protection header.
2. Read `GET /cart` outside shared caches. Use totalItems for the badge, items[].product for display, quantity and lineTotal for rows, and subtotal and currency for the summary. Strip the response token before passing data to Client Components.
3. Validate the product ID and integer quantity on the server. Before increasing a quantity, check the intended total against fresh stock, including units already in the cart. Handle a rejected mutation even after a successful check.
4. On success refresh the current route from the Server Action so both badge and drawer update even when the cookie did not change. A successful add dispatches a client event that opens the drawer. Disable pending controls and show errors. The native dialog supports Escape and focus behavior; clicking its backdrop or a link inside closes it.

| Cart operation  | API request                                   | Meaning                                                          |
| --------------- | --------------------------------------------- | ---------------------------------------------------------------- |
| `add`           | `POST /cart` with `{ productId, quantity }`   | Add the submitted number of units.                               |
| `more` / `less` | `PATCH /cart/{productId}` with `{ quantity }` | Set the absolute quantity after increasing or decreasing by one. |
| `remove`        | `DELETE /cart/{productId}`                    | Remove the line. A quantity reduced to zero is also deleted.     |

If GET /cart confirms a missing cart, show an empty state; the next add creates a replacement cart and overwrites the expired token. On mutation failures, keep the cookie and tell the visitor to check the bag before retrying. Do not automatically retry additive writes because the server may have applied a request whose response was lost.

## Search flow

Map the browser URL `/search?q=shirt&category=clothing` to the API query `search=shirt&category=clothing&limit=6`. The URL holds submitted state. The input holds the draft.

- Reset the timer on every edit. Schedule an automatic search after 300 ms only for at least three trimmed characters. Enter or the search button submits immediately and cancels the timer.
- Clearing the input removes q immediately and retains the selected category. Changing category cancels pending work and updates the URL. Synchronize the draft on browser navigation.
- Build URLs with URLSearchParams. Use router.replace for typing. Key the results boundary by query and category. Keep the input mounted while results load.
- With no filters, show default products. Otherwise apply both filters on the server before limiting to six matches. Use the products endpoint for filtering. Distinguish no matches from a failed request.

## Build and verify

1. Build the shared layout and metadata. Check mobile widths, keyboard navigation and social previews.
2. Connect the API and build home. Delay the promotion response and verify the rest of the page renders independently.
3. Build details. Test a direct product URL, an invalid slug, zero stock and a quantity above stock.
4. Build the cart. Add the same product twice, adjust quantities, remove items and verify totals. Refresh, navigate away and return. Check isolation in a separate browser profile.
5. Build search. Test two versus three characters, rapid typing, immediate submission, clearing during debounce, category-only filtering, no matches and a copied URL.
6. Run `pnpm validate` and `pnpm build`, then `pnpm start`. Repeat the critical flows against the production build with the API configured. Document environment variable names and setup in README. Submit the accessible GitHub repository through the portal.

The assignment permits AI-assisted planning and expects you to write and explain your implementation. Be ready to explain the cache boundaries, stock checks, cookie scope and URL-driven search.
