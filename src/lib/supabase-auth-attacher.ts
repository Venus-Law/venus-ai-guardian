import { createMiddleware } from "@tanstack/react-start";

/**
 * Attaches the Supabase bearer token to every server-function RPC.
 *
 * Replaces the generated `attachSupabaseAuth`: right after hydration the
 * Supabase client may not have restored the persisted session yet, so a plain
 * `getSession()` returns null and the first RPC goes out without an
 * Authorization header (server responds 401 "No authorization header
 * provided"). Here we briefly wait for the session to hydrate before giving up.
 */
async function getAccessToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const { supabase } = await import("@/integrations/supabase/client");

  const { data } = await supabase.auth.getSession();
  if (data.session?.access_token) return data.session.access_token;

  // Session may still be restoring from storage — wait briefly for it.
  return await new Promise<string | null>((resolve) => {
    let settled = false;
    const finish = (token: string | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      sub.data.subscription.unsubscribe();
      resolve(token);
    };
    const sub = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.access_token) finish(session.access_token);
    });
    const timer = setTimeout(async () => {
      const { data: retry } = await supabase.auth.getSession();
      finish(retry.session?.access_token ?? null);
    }, 1200);
  });
}

export const attachSupabaseBearer = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const token = await getAccessToken();
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
