-- Consolida los 20 productos (5ml y 10ml como filas separadas) en 10,
-- cada uno con sus dos precios (5ml / 10ml) como columnas — un solo perfume,
-- el tamaño se elige en la ficha de producto.

alter table products add column price_5ml_ars integer;
alter table products add column price_10ml_ars integer;

update products p5
set price_5ml_ars = p5.price_ars
where p5.slug like '%-5ml';

update products p5
set price_10ml_ars = p10.price_ars
from products p10
where p10.slug = replace(p5.slug, '-5ml', '-10ml')
  and p5.slug like '%-5ml';

delete from products where slug like '%-10ml';

update products
set name = replace(name, ' — 5ml', ''),
    slug = replace(slug, '-5ml', '')
where slug like '%-5ml';

alter table products alter column price_5ml_ars set not null;
alter table products alter column price_10ml_ars set not null;
alter table products drop column price_ars;
alter table products drop column compare_at_price_ars;

-- Cada ítem de pedido ahora también guarda qué tamaño se pidió.
alter table order_items add column size_ml smallint not null default 5 check (size_ml in (5, 10));
