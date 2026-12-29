import Skeleton from "@/components/ui/Skeleton";

export default function ProductPurchaseSkeleton() {
  return (
    <div role="status" aria-label="Checking stock" className="grid gap-4">
      <Skeleton width={105} height={18} />
      <div className="flex gap-4">
        <Skeleton width={90} height={44} />
        <Skeleton width={138} height={44} />
      </div>
    </div>
  );
}
