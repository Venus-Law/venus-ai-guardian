revoke all on function public.has_role(uuid, public.app_role) from public, anon, authenticated;
revoke all on function public.grant_admin_for_verified_email() from public, anon, authenticated;