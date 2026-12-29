import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";

import { getProductDetails } from "@/features/products/queries";
import ProductPurchase, {
  ProductPurchaseSkeleton,
} from "@/features/products/components/ProductPurchase";
import { formatCurrency } from "@/lib/utils/format-currency";

type Props = { params: Promise<{ slug: string }> };

async function getItem({ params }: Props) {
  const { slug } = await params;

  if (!/^[\w-]+$/.test(slug)) notFound();

  return (await getProductDetails(slug)) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, description, images } = await getItem({ params });

  return {
    title: name,
    description: description,
    openGraph: { title: name, description: description, images: images },
  };
}

export default async function ProductPage({ params }: Props) {
  const { category, description, images, price, name, id } = await getItem({
    params,
  });

  return (
    <section className="mx-auto max-w-store px-4 py-4 md:py-8 grid gap-7 md:grid-cols-[1.12fr_1fr]">
      <div className="relative aspect-square overflow-hidden rounded bg-surface">
        {images[0] && (
          <Image
            className="object-contain"
            src={images[0]}
            alt={name}
            fill
            sizes="(max-width: 700px) 95vw, 45vw"
          />
        )}
      </div>
      <div className="pt-6">
        <small className="text-muted">{category.toUpperCase()}</small>
        <h1 className="mb-4">{name}</h1>
        <h2 className="mb-6">{formatCurrency(price)}</h2>
        <p className="mb-6">{description}</p>
        <Suspense fallback={<ProductPurchaseSkeleton />}>
          <ProductPurchase id={id} />
        </Suspense>
      </div>
    </section>
  );
}
