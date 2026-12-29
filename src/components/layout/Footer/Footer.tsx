import { SOCIAL_LINKS } from "@/constants";

export default async function Footer() {
  "use cache";

  return (
    <footer className="border-t border-line py-6 text-muted">
      <div className="mx-auto flex max-w-store flex-col gap-4 px-4 md:flex-row md:items-center text-center md:justify-between">
        <div className="order-2 md:order-1">
          © {new Date().getFullYear()} Vercel Store
        </div>
        <nav
          aria-label="Social links"
          className="flex gap-4 order-1 justify-center"
        >
          {SOCIAL_LINKS.map(({ name, href }) => (
            <a
              className="hover:text-ink"
              href={href}
              key={name}
              rel="noreferrer"
              target="_blank"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
