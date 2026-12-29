export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
};

export type Stock = { stock: number; inStock: boolean; lowStock: boolean };
