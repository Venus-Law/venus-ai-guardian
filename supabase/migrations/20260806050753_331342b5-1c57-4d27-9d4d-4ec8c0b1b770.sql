drop policy "Admins can read inquiries" on public.contact_inquiries;

create policy "Admins can read inquiries"
on public.contact_inquiries for select to authenticated
using (
  exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid() and ur.role = 'admin'
  )
);