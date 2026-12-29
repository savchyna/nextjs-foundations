import ProductGrid from "@/features/products/components/ProductGrid";
import { getSearchResults } from "../../queries";

export default async function SearchResults({ filters }: { filters: string }) {
  const items = await getSearchResults(filters);

  if (!items?.length) {
    return <p>No items found. Please try another search term or category.</p>;
  }

  return <ProductGrid items={items} />;
}
