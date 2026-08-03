"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { OrderStatus } from "@/lib/types";

const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: "nuevo", label: "Nuevo" },
  { value: "contactado", label: "Contactado" },
  { value: "vendido", label: "Vendido" },
  { value: "perdido", label: "Perdido" },
];

const statusColors: Record<OrderStatus, string> = {
  nuevo: "border-primary/50 text-primary",
  contactado: "border-secondary/50 text-secondary",
  vendido: "border-success/50 text-success",
  perdido: "border-destructive/50 text-destructive",
};

export function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [isSaving, setIsSaving] = useState(false);

  async function handleChange(next: OrderStatus) {
    setCurrent(next);
    setIsSaving(true);

    const response = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });

    setIsSaving(false);

    if (response.ok) {
      router.refresh();
    } else {
      setCurrent(status);
    }
  }

  return (
    <select
      value={current}
      disabled={isSaving}
      onChange={(e) => handleChange(e.target.value as OrderStatus)}
      className={`rounded-lg border bg-background px-3 py-1.5 text-sm disabled:opacity-50 ${statusColors[current]}`}
    >
      {statusOptions.map((option) => (
        <option key={option.value} value={option.value} className="bg-surface text-text">
          {option.label}
        </option>
      ))}
    </select>
  );
}
