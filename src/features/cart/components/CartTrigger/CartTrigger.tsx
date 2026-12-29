"use client";

import type { ReactNode } from "react";
import Drawer from "@/components/ui/Drawer";
import { OPEN_CART_DRAWER_EVENT } from "@/features/cart/constants";

export default function CartTrigger({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  return (
    <Drawer
      title="Your bag"
      triggerLabel={`Shopping bag, ${count} items`}
      triggerClassName="inline-flex items-center gap-1.25 p-1.5 relative"
      openEvent={OPEN_CART_DRAWER_EVENT}
      trigger={
        <>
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
          <span className="absolute -right-1.25 top-0 bg-ink text-white p-0.5 rounded-xl text-xs min-w-5">
            {count}
          </span>
        </>
      }
    >
      {children}
    </Drawer>
  );
}
