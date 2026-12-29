import type { Stock } from "@/features/products/types";

export default function StockIndicator({
  stockData,
  available,
}: {
  stockData: Stock | null;
  available: number;
}) {
  const { inStock, lowStock } = stockData ?? {};

  if (!stockData) {
    return <p className="text-red-500 text-sm">Stock unavailable</p>;
  }

  return inStock ? (
    <p
      className={
        lowStock || available === 0
          ? "text-yellow-500 text-sm"
          : "text-green-600 text-sm"
      }
    >
      {available === 0
        ? "No additional units available"
        : `${lowStock ? "Only " : ""}${available} in stock`}
    </p>
  ) : (
    <p className="text-red-500 text-sm">Out of stock</p>
  );
}
