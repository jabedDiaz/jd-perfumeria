export function formatArs(priceArs: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(priceArs);
}

export function buildOrderWhatsappUrl(params: {
  customerName: string;
  items: { name: string; sizeMl: number; quantity: number; priceArs: number }[];
  totalArs: number;
}) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) {
    throw new Error(
      "Falta NEXT_PUBLIC_WHATSAPP_NUMBER. Configurala en .env.local (ver .env.local.example)."
    );
  }

  const { customerName, items, totalArs } = params;
  const lines = items
    .map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${item.sizeMl}ml) (${formatArs(item.priceArs * item.quantity)})`
    )
    .join("\n");

  const message = `Hola! Soy ${customerName}. Quiero comprar:\n${lines}\nTotal: ${formatArs(totalArs)}`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
