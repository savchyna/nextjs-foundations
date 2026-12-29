import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export default function Select({
  className,
  ...props
}: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "rounded border border-neutral-300 bg-white px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
