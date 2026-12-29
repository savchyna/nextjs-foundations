import { Metadata } from "next";
import { ProductGridSkeleton } from "@/features/products/components/ProductGrid";
import { Suspense } from "react";
import SearchResults from "@/features/search/components/SearchResults";
import { SEARCH_LIMIT } from "@/constants";

export const metadata: Metadata = {
  title: "Search",
  openGraph: {
    title: "Search Vercel Store",
    description: "Browse apparel and accessories.",
  },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Search({ searchParams }: Props) {
  const { q, category } = await searchParams;
  const filters = new URLSearchParams();

  if (typeof q === "string" && q.trim()) filters.set("search", q.trim());

  if (typeof category === "string" && category) {
    filters.set("category", category);
  }

  filters.set("limit", filters.size ? String(SEARCH_LIMIT) : "100");

  return (
    <Suspense key={filters.toString()} fallback={<ProductGridSkeleton />}>
      <SearchResults filters={filters.toString()} />
    </Suspense>
  );
}
