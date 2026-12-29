"use client";
import { useActionState } from "react";
import Button from "@/components/ui/Button";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { changeCart } from "@/features/cart/actions";
import { CART_OPERATION } from "@/features/cart/constants";

export default function CartControls({
  id,
  amount,
}: {
  id: string;
  amount: number;
}) {
  const [state, action, pending] = useActionState(changeCart, { message: "" });

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <fieldset
        className="mt-4 flex items-center gap-4 disabled:cursor-wait disabled:opacity-55"
        disabled={pending}
      >
        <QuantitySelector
          value={amount}
          max={state.stockLimit}
          decrease={{ name: "op", value: CART_OPERATION.DECREASE }}
          increase={{ name: "op", value: CART_OPERATION.INCREASE }}
        />
        <Button
          type="submit"
          variant="secondary"
          name="op"
          value={CART_OPERATION.REMOVE}
        >
          Remove
        </Button>
      </fieldset>
      {state.message && (
        <p role="status" className="text-xs italic mt-1">
          {state.message}
        </p>
      )}
    </form>
  );
}
