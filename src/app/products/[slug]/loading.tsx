import Skeleton from "@/components/ui/Skeleton";
import { ProductPurchaseSkeleton } from "@/features/products/components/ProductPurchase";

export default function Loading() {
  return (
    <section
      role="status"
      aria-label="Loading product"
      className="mx-auto max-w-store px-4 py-4 md:py-8 grid gap-7 md:grid-cols-[1.12fr_1fr] items-start"
    >
      <Skeleton containerClassName="aspect-square" height="100%" />
      <div className="grid gap-6 pt-6">
        <Skeleton width="22%" height={14} />
        <Skeleton width="85%" height="clamp(34px,4vw,52px)" />
        <Skeleton width={110} height={32} />
        <Skeleton count={3} containerClassName="grid gap-2" height={16} />
        <ProductPurchaseSkeleton />
      </div>
    </section>
  );
}
