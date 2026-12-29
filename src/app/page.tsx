import { Suspense } from "react";
import { Metadata } from "next";
import Hero from "@/features/home/components/Hero";
import PromoBanner from "@/features/home/components/PromoBanner";
import FeaturedProducts from "@/features/home/components/FeaturedProducts";
import Skeleton from "@/components/ui/Skeleton";
import { ProductGridSkeleton } from "@/features/products/components/ProductGrid";

export const metadata: Metadata = {
  title: "Collection",
  openGraph: {
    title: "Vercel Store",
    description: "Explore our featured collection.",
  },
};

export default function Home() {
  return (
    <>
      <Suspense
        fallback={
          <aside
            className="mb-4 bg-ink px-2 py-2 text-center"
            role="status"
            aria-label="Loading promotion"
          >
            <Skeleton
              containerClassName="mx-auto"
              height={24}
              width="60%"
              baseColor="#333"
              highlightColor="#555"
            />
          </aside>
        }
      >
        <PromoBanner />
      </Suspense>
      <div className="mx-auto max-w-store px-4 grid gap-8">
        <Hero />
        <Suspense fallback={<ProductGridSkeleton />}>
          <FeaturedProducts />
        </Suspense>
      </div>
    </>
  );
}
