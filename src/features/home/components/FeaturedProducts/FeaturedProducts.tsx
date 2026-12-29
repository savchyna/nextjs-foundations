import Button from "@/components/ui/Button";
import ProductGrid from "@/features/products/components/ProductGrid";
import { getFeaturedProducts } from "@/features/home/queries";

export default async function FeaturedProducts() {
  const items = await getFeaturedProducts();

  if (!items?.length) {
    return null;
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2>Featured Products</h2>
        <Button
          href="/search"
          variant="default"
          className="text-sm md:text-base"
        >
          View all
        </Button>
      </div>
      <ProductGrid items={items} />
    </section>
  );
}
