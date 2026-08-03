-- Migración: de "leads" (un producto por consulta) a "orders" con carrito (varios ítems y cantidades).
-- Correr en el SQL Editor de tu proyecto de Supabase (reemplaza el schema anterior).

drop table if exists leads;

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
  quantity integer not null default 1 check (quantity > 0)
);

alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Public can insert orders" on orders
  for insert with check (true);

create policy "Public can insert order_items" on order_items
  for insert with check (true);
