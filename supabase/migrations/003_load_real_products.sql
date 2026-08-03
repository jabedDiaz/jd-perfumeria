-- Carga los nombres y precios reales de los 10 decants de 5ml (reemplaza los placeholder).
-- Ya aplicada en la base de datos real — se deja acá como registro histórico.

update products set name = 'Armaf Odyssey Mandarin Sky', slug = 'armaf-odyssey-mandarin-sky', price_ars = 9000 where slug = 'decant-1';
update products set name = 'The Kingdom', slug = 'the-kingdom', price_ars = 10000 where slug = 'decant-2';
update products set name = 'Al Haramain Amber Oud Gold Edition', slug = 'al-haramain-amber-oud-gold-edition', price_ars = 10000 where slug = 'decant-3';
update products set name = 'Asad Bourbon', slug = 'asad-bourbon', price_ars = 9000 where slug = 'decant-4';
update products set name = 'Asad', slug = 'asad', price_ars = 9000 where slug = 'decant-5';
update products set name = 'Oud For Glory', slug = 'oud-for-glory', price_ars = 9000 where slug = 'decant-6';
update products set name = 'Honor & Glory', slug = 'honor-and-glory', price_ars = 9000 where slug = 'decant-7';
update products set name = 'Jean Lowe', slug = 'jean-lowe', price_ars = 9000 where slug = 'decant-8';
update products set name = 'Armaf Odyssey Mega', slug = 'armaf-odyssey-mega', price_ars = 9000 where slug = 'decant-9';

insert into products (name, slug, price_ars, sort_order)
values ('Khamrah Qahwa', 'khamrah-qahwa', 9000, 10);
