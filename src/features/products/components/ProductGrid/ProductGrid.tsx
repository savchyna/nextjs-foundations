import type { Product } from "@/features/products/types";
import ProductCard from "../ProductCard";

export default function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {items.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}
