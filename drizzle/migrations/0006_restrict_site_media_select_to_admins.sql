-- Remove the public read policy on site_media; reads happen via server functions (supabaseAdmin)
DROP POLICY IF EXISTS "Anyone can read site media" ON public.site_media;

-- Admin-only read access
DROP POLICY IF EXISTS "Admins can view site media" ON public.site_media;
CREATE POLICY "Admins can view site media"
ON public.site_media
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

-- Tighten grants: no direct anon/authenticated reads; service_role keeps full access for server functions
REVOKE SELECT ON public.site_media FROM anon, authenticated;
GRANT SELECT ON public.site_media TO authenticated; -- needed so the admin policy can be evaluated
GRANT ALL ON public.site_media TO service_role;