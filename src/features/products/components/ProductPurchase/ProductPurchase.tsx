import { getCart } from "@/features/cart/queries";
import { getProductStock } from "@/features/products/queries";
import AddToCart from "@/features/cart/components/AddToCart";
import StockIndicator from "../StockIndicator";

export default async function ProductPurchase({ id }: { id: string }) {
  const [data, cart] = await Promise.all([
    getProductStock(id).catch(() => null),
    getCart().catch(() => null),
  ]);
  const inCart =
    cart?.basket.items.find((item) => item.productId === id)?.quantity ?? 0;
  const available = data?.inStock ? Math.max(0, data.stock - inCart) : 0;

  return (
    <>
      <StockIndicator stockData={data} available={available} />
      {inCart > 0 && (
        <p className="text-xs italic">{inCart} already in your bag</p>
      )}
      <AddToCart key={id} id={id} maxQty={available} inCart={inCart} />
    </>
  );
}
