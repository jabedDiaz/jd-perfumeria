# JD Perfumería

Catálogo online de decants de perfume masculinos. El cliente arma un carrito con los decants, tamaño (5ml/10ml) y cantidades que quiera, deja nombre + WhatsApp al finalizar, y es redirigido a un chat de WhatsApp con el dueño para conciliar el pago manualmente. Cada pedido queda guardado en Supabase y se gestiona desde el panel de administración en `/admin`.

**Sitio en vivo:** https://jd-perfumeria.vercel.app
**Panel de administración:** https://jd-perfumeria.vercel.app/admin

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

## Panel de administración (`/admin`)

Muestra todos los pedidos con sus ítems, permite filtrar por estado (nuevo/contactado/vendido/perdido) y cambiar el estado de cada uno. Protegido con Supabase Auth — solo entra quien tenga un usuario creado.

Para crear tu acceso: Supabase → **Authentication → Users → Add user**, cargar email + contraseña, marcar **Auto Confirm User**. Entrar en `/admin/login` con esas credenciales.

## Deploy

Conectar el repo a [Vercel](https://vercel.com/new), cargar las mismas 3 variables de entorno en **Project Settings → Environment Variables**, y desplegar.
