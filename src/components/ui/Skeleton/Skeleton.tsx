import LoadingSkeleton, { type SkeletonProps } from "react-loading-skeleton";
import { cn } from "@/lib/utils/cn";

export default function Skeleton({
  containerClassName,
  ...props
}: SkeletonProps) {
  return (
    <LoadingSkeleton
      inline
      containerClassName={cn("block leading-none", containerClassName)}
      {...props}
    />
  );
}
