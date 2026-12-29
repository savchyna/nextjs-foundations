import { cache } from "react";
import { getCartToken } from "./session";
import { store } from "@/lib/api/client";
import { StoreError } from "@/lib/api/errors";
import type { Basket } from "./types";

async function readCart() {
  const token = await getCartToken();

  if (!token) return null;

  try {
    return { token, basket: (await store<Basket>("/cart", { token })).data };
  } catch (e) {
    if (e instanceof StoreError && e.status === 404) return null;
    throw e;
  }
}

// Share one cart read within a server render, never across users.
export const getCart = cache(readCart);
