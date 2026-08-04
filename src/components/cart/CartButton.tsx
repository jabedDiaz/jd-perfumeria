"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { CartPanel } from "@/components/cart/CartPanel";

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export function CartButton() {
  const { itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="relative flex items-center gap-2 text-sm text-secondary transition-colors hover:text-primary"
      >
        <span className="relative">
          <CartIcon />
          {itemCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-background">
              {itemCount}
            </span>
          )}
        </span>
        Carrito
      </button>

      {isOpen && <CartPanel onClose={() => setIsOpen(false)} />}
    </>
  );
}
