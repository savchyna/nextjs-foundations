import { cacheLife } from "next/cache";
import { store } from "@/lib/api/client";
import type { Product } from "@/features/products/types";
import type { Promotion } from "@/features/home/types";

export async function getFeaturedProducts() {
  "use cache";
  cacheLife("hours");

  const response = await store<Product[]>("/products?featured=true&limit=6");

  return response.data;
}

export async function getPromotion() {
  const response = await store<Promotion>("/promotions");

  return response.data;
}
