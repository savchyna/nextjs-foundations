import type { Product } from "@/features/products/types";

export type CartActionState = {
  message: string;
  stockLimit?: number;
  added?: boolean;
};

export type Basket = {
  totalItems: number;
  subtotal: number;
  items: {
    productId: string;
    product: Product;
    quantity: number;
    lineTotal: number;
  }[];
};

export type CartLine = Basket["items"][number];
