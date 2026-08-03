import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { AddToCartControl } from "@/components/cart/AddToCartControl";
import { createClient } from "@/lib/supabase/server";
import { formatArs } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DecantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`No se pudo cargar el producto: ${error.message}`);
  }

  if (!product) {
    notFound();
  }

  const typedProduct = product as Product;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-muted/20 bg-surface">
          {typedProduct.image_url ? (
            <Image
              src={typedProduct.image_url}
              alt={typedProduct.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted">
              Foto próximamente
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-heading text-3xl text-text">{typedProduct.name}</h1>

          <p className="text-secondary">
            5ml {formatArs(typedProduct.price_5ml_ars)} · 10ml{" "}
            {formatArs(typedProduct.price_10ml_ars)}
          </p>

          {!typedProduct.in_stock && (
            <Badge variant="destructive">
              {typedProduct.stock_note || "Sin stock"}
            </Badge>
          )}

          {typedProduct.description && (
            <p className="text-secondary">{typedProduct.description}</p>
          )}

          <AddToCartControl product={typedProduct} className="mt-4 max-w-xs" />
        </div>
      </div>
    </div>
  );
}
