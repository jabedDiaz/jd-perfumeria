"use client";

import { createContext, useContext, useState } from "react";
import { priceForSize, type DecantSize, type Product } from "@/lib/types";

export interface CartItem {
  product: Product;
  size: DecantSize;
  quantity: number;
}

function lineKey(productId: string, size: DecantSize) {
  return `${productId}:${size}`;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  totalArs: number;
  addItem: (product: Product, size: DecantSize, quantity: number) => void;
  updateQuantity: (productId: string, size: DecantSize, quantity: number) => void;
  removeItem: (productId: string, size: DecantSize) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function addItem(product: Product, size: DecantSize, quantity: number) {
    setItems((current) => {
      const existing = current.find(
        (item) => lineKey(item.product.id, item.size) === lineKey(product.id, size)
      );
      if (existing) {
        return current.map((item) =>
          lineKey(item.product.id, item.size) === lineKey(product.id, size)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { product, size, quantity }];
    });
  }

  function updateQuantity(productId: string, size: DecantSize, quantity: number) {
    setItems((current) =>
      quantity <= 0
        ? current.filter(
            (item) => lineKey(item.product.id, item.size) !== lineKey(productId, size)
          )
        : current.map((item) =>
            lineKey(item.product.id, item.size) === lineKey(productId, size)
              ? { ...item, quantity }
              : item
          )
    );
  }

  function removeItem(productId: string, size: DecantSize) {
    setItems((current) =>
      current.filter((item) => lineKey(item.product.id, item.size) !== lineKey(productId, size))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalArs = items.reduce(
    (sum, item) => sum + item.quantity * priceForSize(item.product, item.size),
    0
  );

  return (
    <CartContext.Provider
      value={{ items, itemCount, totalArs, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de <CartProvider>.");
  }
  return ctx;
}
