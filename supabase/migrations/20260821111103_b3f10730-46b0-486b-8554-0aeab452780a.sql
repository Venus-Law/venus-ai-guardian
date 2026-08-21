-- kb_documents: explicit admin-only read policy; no client writes.
REVOKE ALL ON public.kb_documents FROM anon, authenticated;
GRANT SELECT ON public.kb_documents TO authenticated;
GRANT ALL ON public.kb_documents TO service_role;

DROP POLICY IF EXISTS "Admins can read knowledge base documents" ON public.kb_documents;
CREATE POLICY "Admins can read knowledge base documents"
ON public.kb_documents FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles ur
    WHERE ur.user_id = auth.uid() AND ur.role = 'admin'
  )
);

-- user_roles: explicit policies denying all client-side role writes.
DROP POLICY IF EXISTS "No client inserts of roles" ON public.user_roles;
CREATE POLICY "No client inserts of roles"
ON public.user_roles FOR INSERT TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "No client updates of roles" ON public.user_roles;
CREATE POLICY "No client updates of roles"
ON public.user_roles FOR UPDATE TO anon, authenticated
USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "No client deletes of roles" ON public.user_roles;
CREATE POLICY "No client deletes of roles"
ON public.user_roles FOR DELETE TO anon, authenticated
USING (false);