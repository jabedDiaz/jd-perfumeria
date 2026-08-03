-- Migración: la tienda solo vende decants masculinos, se quita la categoría de género.
-- Correr en el SQL Editor de tu proyecto de Supabase, DESPUÉS de 001_cart_orders.sql.

alter table products drop column category;

update products set name = 'Decant 5ml — Perfume #1', slug = 'decant-1' where slug = 'decant-hombre-1';
update products set name = 'Decant 5ml — Perfume #2', slug = 'decant-2' where slug = 'decant-hombre-2';
update products set name = 'Decant 5ml — Perfume #3', slug = 'decant-3' where slug = 'decant-hombre-3';
update products set name = 'Decant 5ml — Perfume #4', slug = 'decant-4' where slug = 'decant-hombre-4';
update products set name = 'Decant 5ml — Perfume #5', slug = 'decant-5' where slug = 'decant-mujer-1';
update products set name = 'Decant 5ml — Perfume #6', slug = 'decant-6' where slug = 'decant-mujer-2';
update products set name = 'Decant 5ml — Perfume #7', slug = 'decant-7' where slug = 'decant-mujer-3';
update products set name = 'Decant 5ml — Perfume #8', slug = 'decant-8' where slug = 'decant-mujer-4';
update products set name = 'Decant 5ml — Perfume #9', slug = 'decant-9' where slug = 'decant-mujer-5';
