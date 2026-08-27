CREATE TABLE public.broken_link_reports (
  id uuid primary key default gen_random_uuid(),
  tool_name text not null,
  reported_url text,
  page_url text not null,
  note text,
  status text not null default 'open',
  created_at timestamptz not null default now()
);
GRANT SELECT ON public.broken_link_reports TO authenticated;
GRANT ALL ON public.broken_link_reports TO service_role;
ALTER TABLE public.broken_link_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view broken link reports" ON public.broken_link_reports FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));