-- Explicitly deny all client-side writes to contact_inquiries.
REVOKE INSERT, UPDATE, DELETE ON public.contact_inquiries FROM anon, authenticated;
GRANT SELECT ON public.contact_inquiries TO authenticated;
GRANT ALL ON public.contact_inquiries TO service_role;

-- Explicitly deny all client-side writes to user_roles (prevents privilege escalation).
REVOKE INSERT, UPDATE, DELETE ON public.user_roles FROM anon, authenticated;
REVOKE ALL ON public.user_roles FROM anon;
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;