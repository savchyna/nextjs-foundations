import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils/format-currency";
import type { CartLine } from "@/features/cart/types";
import CartControls from "../CartControls";

export default function CartItem({ item }: { item: CartLine }) {
  const { productId, product, quantity, lineTotal } = item;
  const { name, price, slug, images } = product;

  return (
    <article className="border-b border-line pb-4 mb-4">
      <div className="flex items-center justify-between gap-4">
        {images[0] && (
          <Image width={64} height={64} src={images[0]} alt={name} />
        )}
        <span>
          <Link
            href={`/products/${slug}`}
            className="text-primary hover:underline"
          >
            {name}
          </Link>
          <br />
          {formatCurrency(price)} each
        </span>
        <b>{formatCurrency(lineTotal)}</b>
      </div>
      <CartControls id={productId} amount={quantity} />
    </article>
  );
}
