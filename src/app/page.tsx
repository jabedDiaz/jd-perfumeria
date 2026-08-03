import { ProductGrid } from "@/components/catalog/ProductGrid";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(`No se pudieron cargar los productos: ${error.message}`);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-heading text-4xl text-text">Decants originales</h1>
        <p className="mt-3 text-secondary">
          Elegí tu decant y coordiná la compra directo por WhatsApp con nosotros.
        </p>
      </div>
      <ProductGrid products={(products ?? []) as Product[]} />
    </div>
  );
}
