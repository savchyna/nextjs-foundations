"use server";

import { refresh } from "next/cache";
import { store } from "@/lib/api/client";
import { getProductStock } from "@/features/products/queries";
import { CART_OPERATION } from "./constants";
import { parseCartChange } from "./schemas";
import { getCart } from "./queries";
import { createCart } from "./session";

import type { CartActionState } from "./types";

export async function changeCart(
  _previous: CartActionState,
  form: FormData,
): Promise<CartActionState> {
  const change = parseCartChange(form);
  if (!change) return { message: "Invalid item or quantity." };

  const { id, operation, amount } = change;
  const isAdd = operation === CART_OPERATION.ADD;

  try {
    const cart = await getCart();
    const currentQuantity =
      cart?.basket.items.find((i) => i.productId === id)?.quantity ?? 0;

    if (currentQuantity === 0 && !isAdd) {
      return {
        message: "This item is no longer in your bag. Reload the page.",
      };
    }

    let nextQuantity: number;
    switch (operation) {
      case CART_OPERATION.ADD:
        nextQuantity = currentQuantity + amount;
        break;
      case CART_OPERATION.INCREASE:
        nextQuantity = currentQuantity + 1;
        break;
      case CART_OPERATION.DECREASE:
        nextQuantity = currentQuantity - 1;
        break;
      case CART_OPERATION.REMOVE:
        nextQuantity = 0;
        break;
    }

    let stockLimit: number | undefined;
    if (nextQuantity > currentQuantity) {
      const live = await getProductStock(id);
      stockLimit = live.inStock ? live.stock : 0;
      if (nextQuantity > stockLimit) {
        return {
          stockLimit,
          message: `Only ${stockLimit} available. You already have ${currentQuantity} in your bag.`,
        };
      }
    }

    const token = cart?.token ?? (await createCart());
    if (isAdd) {
      await store("/cart", {
        token,
        method: "POST",
        body: { productId: id, quantity: amount },
      });
    } else if (nextQuantity === 0) {
      await store("/cart/" + id, { token, method: "DELETE" });
    } else {
      await store("/cart/" + id, {
        token,
        method: "PATCH",
        body: { quantity: nextQuantity },
      });
    }

    refresh();
    return {
      message: isAdd ? "Added to bag." : "",
      added: isAdd,
    };
  } catch {
    return {
      message: "Could not confirm the update. Check your bag before retrying.",
    };
  }
}
