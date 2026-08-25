create table if not exists public.site_media (
  key text primary key,
  path text not null,
  content_type text,
  updated_at timestamptz not null default now()
);

grant select on public.site_media to anon, authenticated;
grant all on public.site_media to service_role;

alter table public.site_media enable row level security;

create policy "Anyone can read site media" on public.site_media
  for select to anon, authenticated using (true);

create policy "Admins can insert site media" on public.site_media
  for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update site media" on public.site_media
  for update to authenticated using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete site media" on public.site_media
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can read site-media objects" on storage.objects
  for select to authenticated
  using (bucket_id = 'site-media' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can upload site-media objects" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-media' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can update site-media objects" on storage.objects
  for update to authenticated
  using (bucket_id = 'site-media' and public.has_role(auth.uid(), 'admin'))
  with check (bucket_id = 'site-media' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete site-media objects" on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-media' and public.has_role(auth.uid(), 'admin'));