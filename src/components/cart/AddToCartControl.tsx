"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartContext";
import { formatArs } from "@/lib/whatsapp";
import { priceForSize, type DecantSize, type Product } from "@/lib/types";

const sizes: DecantSize[] = [5, 10];

export function AddToCartControl({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { addItem } = useCart();
  const [size, setSize] = useState<DecantSize>(5);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(product, size, quantity);
    setQuantity(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="flex rounded-lg border border-muted/30 p-0.5">
          {sizes.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSize(option)}
              className={`rounded-md px-3 py-1 text-sm transition-colors ${
                size === option
                  ? "bg-primary text-background"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {option}ml
            </button>
          ))}
        </div>
        <p className="text-primary">{formatArs(priceForSize(product, size))}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-lg border border-muted/30">
          <button
            type="button"
            aria-label="Restar cantidad"
            className="px-3 py-2 text-secondary hover:text-primary disabled:opacity-30"
            disabled={!product.in_stock || quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-6 text-center text-sm text-text">{quantity}</span>
          <button
            type="button"
            aria-label="Sumar cantidad"
            className="px-3 py-2 text-secondary hover:text-primary disabled:opacity-30"
            disabled={!product.in_stock}
            onClick={() => setQuantity((q) => q + 1)}
          >
            +
          </button>
        </div>

        <Button disabled={!product.in_stock} onClick={handleAdd} className="flex-1">
          {justAdded ? "Agregado ✓" : "Agregar al carrito"}
        </Button>
      </div>
    </div>
  );
}
