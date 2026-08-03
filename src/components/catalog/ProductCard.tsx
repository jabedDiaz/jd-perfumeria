import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { AddToCartControl } from "@/components/cart/AddToCartControl";
import { formatArs } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-muted/20 bg-surface transition-colors hover:border-primary/60">
      <Link href={`/decant/${product.slug}`} className="block">
        <div className="relative aspect-square w-full bg-background">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted">
              Foto próximamente
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/decant/${product.slug}`}>
          <p className="font-heading text-lg leading-tight text-text">
            {product.name}
          </p>
        </Link>

        <p className="text-sm text-secondary">
          Desde {formatArs(product.price_5ml_ars)}
        </p>

        {!product.in_stock && (
          <Badge variant="destructive">
            {product.stock_note || "Sin stock"}
          </Badge>
        )}

        <AddToCartControl product={product} className="mt-auto" />
      </div>
    </div>
  );
}
