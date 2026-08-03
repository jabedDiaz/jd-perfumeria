"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useCart } from "@/components/cart/CartContext";
import { formatArs } from "@/lib/whatsapp";
import { priceForSize } from "@/lib/types";

type Step = "cart" | "checkout" | "success";
type SubmitStatus = "idle" | "submitting" | "error";

export function CartPanel({ onClose }: { onClose: () => void }) {
  const { items, totalArs, updateQuantity, removeItem, clearCart } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleClose() {
    onClose();
    if (step === "success") setStep("cart");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitStatus("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          items: items.map((item) => ({
            product_id: item.product.id,
            size: item.size,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error ?? "No se pudo procesar tu pedido.");
      }

      window.open(data.whatsapp_url, "_blank");
      clearCart();
      setStep("success");
      setSubmitStatus("idle");
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "No se pudo procesar tu pedido."
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="flex max-h-[85vh] w-full max-w-md flex-col rounded-xl border border-muted/20 bg-surface p-6">
        {step === "success" && (
          <div className="flex flex-col gap-4 text-center">
            <p className="font-heading text-xl text-primary">¡Listo!</p>
            <p className="text-sm text-secondary">
              Te abrimos WhatsApp para que coordines tu pedido.
            </p>
            <Button onClick={handleClose}>Cerrar</Button>
          </div>
        )}

        {step === "cart" && (
          <>
            <p className="font-heading text-xl text-text">Tu carrito</p>

            {items.length === 0 ? (
              <p className="mt-6 text-sm text-secondary">
                Todavía no agregaste ningún decant.
              </p>
            ) : (
              <div className="mt-4 flex flex-col gap-4 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}:${item.size}`}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-1">
                      <p className="text-sm text-text">
                        {item.product.name}{" "}
                        <span className="text-secondary">— {item.size}ml</span>
                      </p>
                      <p className="text-xs text-secondary">
                        {formatArs(priceForSize(item.product, item.size))} c/u
                      </p>
                    </div>
                    <div className="flex items-center rounded-lg border border-muted/30">
                      <button
                        type="button"
                        aria-label="Restar cantidad"
                        className="px-2 py-1 text-secondary hover:text-primary"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Sumar cantidad"
                        className="px-2 py-1 text-secondary hover:text-primary"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="text-xs text-muted hover:text-destructive"
                    >
                      Quitar
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-muted/20 pt-4">
              <p className="text-sm text-secondary">Total</p>
              <p className="font-heading text-lg text-primary">{formatArs(totalArs)}</p>
            </div>

            <div className="mt-4 flex gap-3">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                Seguir comprando
              </Button>
              <Button
                disabled={items.length === 0}
                onClick={() => setStep("checkout")}
                className="flex-1"
              >
                Finalizar pedido
              </Button>
            </div>
          </>
        )}

        {step === "checkout" && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <p className="font-heading text-xl text-text">Tus datos</p>
            <p className="text-sm text-secondary">
              Dejanos tu nombre y WhatsApp para coordinar tu pedido de{" "}
              {formatArs(totalArs)}.
            </p>

            <label className="flex flex-col gap-1 text-sm text-secondary">
              Nombre
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-secondary">
              WhatsApp
              <Input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej: +54 9 11 5555-5555"
              />
            </label>

            {submitStatus === "error" && (
              <p className="text-sm text-destructive">{errorMessage}</p>
            )}

            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setStep("cart")}
                className="flex-1"
              >
                Volver
              </Button>
              <Button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="flex-1"
              >
                {submitStatus === "submitting" ? "Enviando..." : "Confirmar pedido"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
