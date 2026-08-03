# JD Perfumería

Catálogo online de decants de perfume masculinos. El cliente arma un carrito con los decants y cantidades que quiera, deja nombre + WhatsApp al finalizar, y es redirigido a un chat de WhatsApp con el dueño para conciliar el pago manualmente. Cada pedido queda guardado en Supabase como base de un futuro CRM.

## Setup

1. Instalar dependencias:
   ```bash
   pnpm install
   ```

2. Crear un proyecto gratis en [supabase.com](https://supabase.com/dashboard) → **New Project**.

3. En el proyecto nuevo, ir a **SQL Editor** y correr el contenido de [`supabase/schema.sql`](supabase/schema.sql). Esto crea las tablas `products`, `orders` y `order_items`, las políticas de acceso, y carga 9 productos placeholder para editar después.

4. Copiar `.env.local.example` a `.env.local` y completar:
   - `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` → Supabase → **Project Settings → API**.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` → ya viene con el número del dueño cargado.

5. Levantar el servidor de desarrollo:
   ```bash
   pnpm dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000).

## Editar el catálogo

Por ahora los productos se editan directo en Supabase → **Table Editor → products**: nombre, precio, stock, y `image_url` (subiendo la foto a **Storage** y pegando la URL pública). No hace falta tocar código.

## Deploy

Conectar el repo a [Vercel](https://vercel.com/new), cargar las mismas 3 variables de entorno en **Project Settings → Environment Variables**, y desplegar.
