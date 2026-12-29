# Vercel Swag Store

A Next.js 16 App Router storefront for the Next.js Foundations assignment. See [ARCHITECTURE.md](ARCHITECTURE.md) for the rendering decisions and verification checklist.

## Validation

Run `pnpm validate` to check Prettier formatting, ESLint (zero warnings), TypeScript and Vitest. The command stops at the first failing check. Use `pnpm lint:fix` and `pnpm format` to apply automatic fixes, then rerun validation. The production build is a separate check.

## Local setup

Use Node.js 24 and pnpm. Run `pnpm install --frozen-lockfile`, then create `.env.local` in the project root.

```dotenv
ENDPOINT_API_URL=https://vercel-swag-store-api.vercel.app/api
SECRET_BYPASS_TOKEN=
```

Set the token from the [assignment API documentation](https://vercel-swag-store-api.vercel.app/api/docs#description/quick-start). Keep it private. The build needs API access to prerender categories and featured products.

Run `pnpm dev` and open [localhost:3000](http://localhost:3000). Stop the development server before running production checks.

```sh
pnpm build
pnpm start
```

Try the homepage, a product detail link and `/search?q=black`. Add an available product, reload, change the quantity and remove it. Prices are USD. Stock changes between requests and anonymous carts expire after 24 hours of inactivity.
