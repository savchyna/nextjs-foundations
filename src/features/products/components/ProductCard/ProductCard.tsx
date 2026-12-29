import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/features/products/types";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function ProductCard({ product }: { product: Product }) {
  const { name, slug, price, images } = product;

  return (
    <Link
      className="group min-w-0 border border-line p-4 rounded"
      href={`/products/${slug}`}
    >
      <div className="relative aspect-square overflow-hidden rounded bg-surface mb-4">
        {!!images?.length && (
          <Image
            className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-[1.04]"
            src={images[0]}
            alt={name}
            fill
            sizes="(max-width:700px) 95vw, 45vw"
          />
        )}
      </div>
      <div className="grid gap-1.5 md:flex md:items-start md:justify-between md:gap-4">
        <strong>{name}</strong>
        <span>{formatCurrency(price)}</span>
      </div>
    </Link>
  );
}
