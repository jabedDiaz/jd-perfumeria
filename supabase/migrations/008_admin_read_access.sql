-- El panel de administración necesita leer y actualizar pedidos.
-- Solo usuarios autenticados (vos, con tu login) pueden hacerlo — nunca el público.

create policy "Authenticated can read orders" on orders
  for select to authenticated using (true);

create policy "Authenticated can update orders" on orders
  for update to authenticated using (true) with check (true);

create policy "Authenticated can read order_items" on order_items
  for select to authenticated using (true);
