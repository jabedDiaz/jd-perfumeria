export type DecantSize = 5 | 10;

export interface Product {
  id: string;
  name: string;
  slug: string;
  price_5ml_ars: number;
  price_10ml_ars: number;
  description: string | null;
  image_url: string | null;
  in_stock: boolean;
  stock_note: string | null;
  sort_order: number;
}

export function priceForSize(product: Product, size: DecantSize) {
  return size === 5 ? product.price_5ml_ars : product.price_10ml_ars;
}

export type OrderStatus = "nuevo" | "contactado" | "vendido" | "perdido";

export interface Order {
  id: string;
  name: string;
  phone: string;
  status: OrderStatus;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name_snapshot: string;
  price_ars_snapshot: number;
  size_ml: DecantSize;
  quantity: number;
}

export interface OrderWithItems extends Order {
  order_items: OrderItem[];
}
