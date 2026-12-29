import { formatCurrency } from "@/lib/utils/format-currency";

export default function CartSummary({ subtotal }: { subtotal: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h3>Subtotal</h3>
      <strong>{formatCurrency(subtotal)}</strong>
    </div>
  );
}
