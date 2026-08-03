-- Se suman los decants de 10ml, todos a $18.000 parejo (sin importar el perfume).
-- Los 10 productos existentes pasan a ser explícitamente la versión "5ml".

update products
set name = name || ' — 5ml',
    slug = slug || '-5ml';

insert into products (name, slug, price_ars, sort_order)
select
  replace(name, ' — 5ml', ' — 10ml'),
  replace(slug, '-5ml', '-10ml'),
  18000,
  sort_order + 10
from products
where slug like '%-5ml';
