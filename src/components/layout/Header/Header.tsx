import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CartDrawer from "@/features/cart/components/CartDrawer";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95">
      <nav className="mx-auto flex justify-between h-16 max-w-store items-center gap-3 px-4 text-[15px]">
        <div className="flex items-center gap-4">
          <Link
            className="mr-auto flex items-center gap-1.5 text-[17px] font-bold tracking-[-1px] md:text-[21px]"
            href="/"
          >
            <Image src="/logo.svg" alt="Vercel Store" width={19} height={17} />
            Vercel Store
          </Link>
          <Link href="/" className="hidden md:inline hover:text-muted">
            Home
          </Link>
          <Link href="/search" className="hidden md:inline hover:text-muted">
            Search
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/search" aria-label="Search" className="md:hidden">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <circle cx="10.5" cy="10.5" r="7.5" />
              <path d="m16 16 5 5" />
            </svg>
          </Link>
          <Suspense
            fallback={
              <svg
                width="20"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M4 7h16l1 15H3zM8 9V5a4 4 0 0 1 8 0v4" />
              </svg>
            }
          >
            <CartDrawer />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
