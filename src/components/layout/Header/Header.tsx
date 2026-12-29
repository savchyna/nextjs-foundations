import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CartDrawer from "@/features/cart/components/CartDrawer";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95">
      <nav className="mx-auto flex h-16 max-w-store items-center gap-3 px-4 text-[15px]">
        <Link
          className="mr-auto flex items-center gap-1.5 text-[17px] font-bold tracking-[-1px] md:text-[21px]"
          href="/"
        >
          <Image src="/logo.svg" alt="Vercel Store" width={19} height={17} />
          Vercel Store
        </Link>
        <Link className="hidden md:inline" href="/">
          Home
        </Link>
        <Link className="hidden md:inline" href="/search">
          Search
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
      </nav>
    </header>
  );
}
