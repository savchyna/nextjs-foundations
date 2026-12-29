import { connection } from "next/server";

import { getCart } from "@/features/cart/queries";
import CartTrigger from "../CartTrigger";
import CartItem from "../CartItem";
import CartSummary from "../CartSummary";

export default async function CartDrawer() {
  await connection();

  const result = await getCart().catch(() => false as const);

  if (result === false) return <span>Bag unavailable</span>;

  const { totalItems, items, subtotal } = result?.basket || {
    totalItems: 0,
    items: [],
    subtotal: 0,
  };

  return (
    <CartTrigger count={totalItems ?? 0}>
      {items.length ? (
        <>
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
          <CartSummary subtotal={subtotal} />
        </>
      ) : (
        <p>Your bag is empty.</p>
      )}
    </CartTrigger>
  );
}
