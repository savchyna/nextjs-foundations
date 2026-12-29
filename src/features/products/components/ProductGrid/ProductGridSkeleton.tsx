import Skeleton from "@/components/ui/Skeleton";

export default function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="min-w-0 rounded border border-line p-4"
        >
          <Skeleton containerClassName="aspect-square mb-4" height="100%" />
          <div className="grid gap-1.5 md:flex md:justify-between md:gap-4">
            <Skeleton containerClassName="w-2/3" height={18} />
            <Skeleton width={54} height={18} />
          </div>
        </div>
      ))}
    </div>
  );
}
