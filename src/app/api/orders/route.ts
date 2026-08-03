import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { buildOrderWhatsappUrl } from "@/lib/whatsapp";
import { priceForSize, type DecantSize, type Product } from "@/lib/types";

const orderSchema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio."),
  phone: z.string().trim().min(8, "Ingresá un WhatsApp válido."),
  items: z
    .array(
      z.object({
        product_id: z.string().uuid("Producto inválido."),
        size: z.union([z.literal(5), z.literal(10)]),
        quantity: z.number().int().positive("Cantidad inválida."),
      })
    )
    .min(1, "El carrito está vacío."),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = orderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  const { name, phone, items } = parsed.data;
  const supabase = await createClient();

  const uniqueProductIds = [...new Set(items.map((item) => item.product_id))];
  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("*")
    .in("id", uniqueProductIds);

  if (productsError) {
    return NextResponse.json(
      { success: false, error: productsError.message },
      { status: 500 }
    );
  }

  const typedProducts = (products ?? []) as Product[];
  if (typedProducts.length !== uniqueProductIds.length) {
    return NextResponse.json(
      { success: false, error: "Uno de los productos ya no está disponible." },
      { status: 404 }
    );
  }

  // Generamos el id nosotros mismos: la tabla "orders" no tiene policy de SELECT
  // (a propósito, para que nadie pueda leer los pedidos de otros clientes), así que
  // no podemos pedirle a Supabase que nos devuelva la fila insertada.
  const orderId = crypto.randomUUID();

  const { error: orderError } = await supabase
    .from("orders")
    .insert({ id: orderId, name, phone });

  if (orderError) {
    return NextResponse.json(
      { success: false, error: orderError.message },
      { status: 500 }
    );
  }

  const orderItemsPayload = items.map((item) => {
    const product = typedProducts.find((p) => p.id === item.product_id)!;
    const size = item.size as DecantSize;
    return {
      order_id: orderId,
      product_id: product.id,
      product_name_snapshot: product.name,
      price_ars_snapshot: priceForSize(product, size),
      size_ml: size,
      quantity: item.quantity,
    };
  });

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItemsPayload);

  if (itemsError) {
    return NextResponse.json(
      { success: false, error: itemsError.message },
      { status: 500 }
    );
  }

  const totalArs = orderItemsPayload.reduce(
    (sum, item) => sum + item.price_ars_snapshot * item.quantity,
    0
  );

  const whatsappUrl = buildOrderWhatsappUrl({
    customerName: name,
    items: orderItemsPayload.map((item) => ({
      name: item.product_name_snapshot,
      sizeMl: item.size_ml,
      quantity: item.quantity,
      priceArs: item.price_ars_snapshot,
    })),
    totalArs,
  });

  return NextResponse.json({ success: true, whatsapp_url: whatsappUrl });
}
