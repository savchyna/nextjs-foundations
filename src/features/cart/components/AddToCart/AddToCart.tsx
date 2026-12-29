"use client";

import { useActionState, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { changeCart } from "@/features/cart/actions";
import {
  CART_OPERATION,
  OPEN_CART_DRAWER_EVENT,
} from "@/features/cart/constants";
import QuantitySelector from "@/components/ui/QuantitySelector";

export default function AddToCart({
  id,
  maxQty,
  inCart,
}: {
  id: string;
  maxQty: number;
  inCart: number;
}) {
  const [state, action, pending] = useActionState(changeCart, { message: "" });

  const [selected, setSelected] = useState(1);
  const actionStockLimit = state.added ? undefined : state.stockLimit;
  const limit = Math.max(
    0,
    Math.min(
      maxQty,
      actionStockLimit === undefined ? maxQty : actionStockLimit - inCart,
    ),
  );
  const quantity = limit > 0 ? Math.min(limit, Math.max(1, selected)) : 0;

  if (quantity > 0 && quantity !== selected) setSelected(quantity);

  useEffect(() => {
    if (state.added) window.dispatchEvent(new Event(OPEN_CART_DRAWER_EVENT));
  }, [state]);

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      {limit > 0 && (
        <fieldset
          className="mt-4 flex items-center gap-4 disabled:cursor-wait disabled:opacity-55"
          disabled={pending}
        >
          <input type="hidden" name="op" value={CART_OPERATION.ADD} />
          <QuantitySelector
            value={quantity}
            max={limit}
            decrease={{ onClick: () => setSelected(quantity - 1) }}
            increase={{ onClick: () => setSelected(quantity + 1) }}
          />
          <Button type="submit">{pending ? "Adding…" : "Add to Cart"}</Button>
        </fieldset>
      )}
      {state.message && !state.added ? (
        <p role="status" className="text-xs italic mt-1">
          {state.message}
        </p>
      ) : limit === 0 && inCart > 0 ? (
        <p role="status" className="text-xs italic mt-1">
          Maximum available quantity is already in your bag.
        </p>
      ) : null}
    </form>
  );
}
