import { cacheLife } from "next/cache";
import { store } from "@/lib/api/client";
import type { Product } from "@/features/products/types";
import type { CategoryFilterOption } from "@/features/search/type";

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  const response = await store<CategoryFilterOption[]>("/categories");

  return response.data;
}

export async function getSearchResults(filters: string) {
  const response = await store<Product[]>("/products?" + filters);

  return response.data;
}
