import Link from "next/link";
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect";
import { createClient } from "@/lib/supabase/server";
import { formatArs } from "@/lib/whatsapp";
import type { OrderStatus, OrderWithItems } from "@/lib/types";

export const dynamic = "force-dynamic";

const statusFilters: { value: OrderStatus | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "nuevo", label: "Nuevo" },
  { value: "contactado", label: "Contactado" },
  { value: "vendido", label: "Vendido" },
  { value: "perdido", label: "Perdido" },
];

function isValidStatus(value: string | undefined): value is OrderStatus {
  return value === "nuevo" || value === "contactado" || value === "vendido" || value === "perdido";
}

function orderTotal(order: OrderWithItems) {
  return order.order_items.reduce(
    (sum, item) => sum + item.price_ars_snapshot * item.quantity,
    0
  );
}

function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function whatsappContactUrl(phone: string) {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}`;
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = await createClient();

  const { data: allOrders, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`No se pudieron cargar los pedidos: ${error.message}`);
  }

  const orders = (allOrders ?? []) as OrderWithItems[];

  const totalRevenue = orders
    .filter((order) => order.status !== "perdido")
    .reduce((sum, order) => sum + orderTotal(order), 0);
  const newCount = orders.filter((order) => order.status === "nuevo").length;

  const visibleOrders = isValidStatus(status)
    ? orders.filter((order) => order.status === status)
    : orders;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-muted/20 bg-surface p-5">
          <p className="text-sm text-secondary">Pedidos totales</p>
          <p className="font-heading text-2xl text-text">{orders.length}</p>
        </div>
        <div className="rounded-xl border border-muted/20 bg-surface p-5">
          <p className="text-sm text-secondary">Facturado (sin perdidos)</p>
          <p className="font-heading text-2xl text-primary">{formatArs(totalRevenue)}</p>
        </div>
        <div className="rounded-xl border border-muted/20 bg-surface p-5">
          <p className="text-sm text-secondary">Nuevos sin contactar</p>
          <p className="font-heading text-2xl text-text">{newCount}</p>
        </div>
      </div>

      <nav className="mb-6 flex gap-4 border-b border-muted/20 text-sm text-secondary">
        {statusFilters.map((filter) => {
          const isActive =
            filter.value === "todos" ? !status : status === filter.value;
          return (
            <Link
              key={filter.value}
              href={filter.value === "todos" ? "/admin" : `/admin?status=${filter.value}`}
              className={`border-b-2 pb-2 transition-colors ${
                isActive
                  ? "border-primary text-primary"
                  : "border-transparent hover:text-primary"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      {visibleOrders.length === 0 ? (
        <p className="text-sm text-secondary">No hay pedidos en esta vista.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {visibleOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-muted/20 bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-text">
                    {order.name}{" "}
                    <a
                      href={whatsappContactUrl(order.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {order.phone}
                    </a>
                  </p>
                  <p className="text-xs text-muted">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-heading text-lg text-primary">
                    {formatArs(orderTotal(order))}
                  </p>
                  <OrderStatusSelect orderId={order.id} status={order.status} />
                </div>
              </div>

              <ul className="mt-3 flex flex-col gap-1 border-t border-muted/20 pt-3 text-sm text-secondary">
                {order.order_items.map((item) => (
                  <li key={item.id}>
                    {item.quantity}x {item.product_name_snapshot} ({item.size_ml}ml) —{" "}
                    {formatArs(item.price_ars_snapshot * item.quantity)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
