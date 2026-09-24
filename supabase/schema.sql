-- JD Perfumería — schema + seed
-- Correr en el SQL Editor de tu proyecto de Supabase.

create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  price_5ml_ars integer not null,
  price_10ml_ars integer not null,
  description text,
  image_url text,
  in_stock boolean not null default true,
  stock_note text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Un pedido puede incluir varios decants (carrito), cada uno con su tamaño (5ml/10ml) y cantidad.
create table orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  status text not null default 'nuevo' check (status in ('nuevo','contactado','vendido','perdido')),
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name_snapshot text not null,
  price_ars_snapshot integer not null,
  size_ml smallint not null default 5 check (size_ml in (5, 10)),
  quantity integer not null default 1 check (quantity > 0)
);

alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Public can read products" on products
  for select using (true);

create policy "Public can insert orders" on orders
  for insert with check (true);

create policy "Public can insert order_items" on order_items
  for insert with check (true);

-- Panel de administración: solo usuarios autenticados leen y actualizan pedidos.
create policy "Authenticated can read orders" on orders
  for select to authenticated using (true);

create policy "Authenticated can update orders" on orders
  for update to authenticated using (true) with check (true);

create policy "Authenticated can read order_items" on order_items
  for select to authenticated using (true);

-- Fotos de productos: crear antes el bucket público "product-images" en Storage.
-- Las fotos se suben desde el dashboard de Supabase, así que el público solo lee.
create policy "Public can read product images" on storage.objects
  for select using (bucket_id = 'product-images');

-- Seed: 10 decants placeholder — editá nombre y precios desde el Table Editor de Supabase.
insert into products (name, slug, price_5ml_ars, price_10ml_ars, sort_order) values
  ('Perfume #1', 'perfume-1', 9000, 17500, 1),
  ('Perfume #2', 'perfume-2', 9000, 17500, 2),
  ('Perfume #3', 'perfume-3', 9000, 17500, 3),
  ('Perfume #4', 'perfume-4', 9000, 17500, 4),
  ('Perfume #5', 'perfume-5', 9000, 17500, 5),
  ('Perfume #6', 'perfume-6', 9000, 17500, 6),
  ('Perfume #7', 'perfume-7', 9000, 17500, 7),
  ('Perfume #8', 'perfume-8', 9000, 17500, 8),
  ('Perfume #9', 'perfume-9', 9000, 17500, 9),
  ('Perfume #10', 'perfume-10', 9000, 17500, 10);
