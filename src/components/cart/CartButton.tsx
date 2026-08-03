"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { CartPanel } from "@/components/cart/CartPanel";

export function CartButton() {
  const { itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="relative text-sm text-secondary transition-colors hover:text-primary"
      >
        Carrito
        {itemCount > 0 && (
          <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-background">
            {itemCount}
          </span>
        )}
      </button>

      {isOpen && <CartPanel onClose={() => setIsOpen(false)} />}
    </>
  );
}
