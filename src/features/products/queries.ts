import { cache } from "react";
import { cacheLife } from "next/cache";

import { store } from "@/lib/api/client";
import { StoreError } from "@/lib/api/errors";

import type { Product, Stock } from "./types";

async function getCachedProductDetails(slug: string) {
  "use cache";

  cacheLife("minutes");

  try {
    const product = await store<Product>(
      `/products/${encodeURIComponent(slug)}`,
    );

    cacheLife("hours");

    return product.data;
  } catch (e) {
    if (e instanceof StoreError && e.status === 404) {
      return null;
    }

    throw e;
  }
}

export const getProductDetails = cache(getCachedProductDetails);

export async function getProductStock(id: string) {
  const response = await store<Stock>(
    `/products/${encodeURIComponent(id)}/stock`,
  );

  return response.data;
}
