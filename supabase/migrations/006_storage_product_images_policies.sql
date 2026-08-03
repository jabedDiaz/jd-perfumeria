create policy "Public can read product images" on storage.objects
  for select using (bucket_id = 'product-images');

create policy "Public can upload product images" on storage.objects
  for insert with check (bucket_id = 'product-images');
