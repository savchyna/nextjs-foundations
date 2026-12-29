import Skeleton from "@/components/ui/Skeleton";
import { Suspense, type ReactNode } from "react";
import { getCategories } from "@/features/search/queries";
import SearchForm from "@/features/search/components/SearchForm";

export default async function SearchLayout({
  children,
}: {
  children: ReactNode;
}) {
  const options = await getCategories();

  return (
    <div className="mx-auto max-w-store px-4 py-4 md:py-8">
      <h1 className="mb-6">Shop collection</h1>
      <div className="grid gap-4 md:gap-6">
        <Suspense fallback={<Skeleton height={46} />}>
          <SearchForm options={options} />
        </Suspense>
        {children}
      </div>
    </div>
  );
}
