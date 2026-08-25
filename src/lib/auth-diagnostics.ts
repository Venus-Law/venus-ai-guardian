import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/**
 * Structured logging around Supabase auth. Registered globally in src/start.ts
 * so every server-function RPC emits one client-side and one server-side record.
 *
 * Logs are single-line JSON prefixed with `[auth-diag]` so they can be grepped
 * in production worker logs. No tokens or claims values are ever logged, only
 * shapes, lengths and presence flags.
 */

type Json = Record<string, unknown>;

function log(payload: Json) {
  try {
    console.log(`[auth-diag] ${JSON.stringify(payload)}`);
  } catch {
    console.log("[auth-diag] {\"event\":\"log_serialize_failed\"}");
  }
}

function safeHost(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).pathname;
  } catch {
    return null;
  }
}

export const logSupabaseAuthDiagnostics = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    const startedAt = Date.now();
    let sessionState: Json = { sessionCheck: "skipped_ssr" };

    if (typeof window !== "undefined") {
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { data, error } = await supabase.auth.getSession();
        const session = data.session;
        const expiresAt = session?.expires_at ?? null;
        sessionState = {
          hasSession: Boolean(session),
          hasAccessToken: Boolean(session?.access_token),
          tokenSegments: session?.access_token
            ? session.access_token.split(".").length
            : 0,
          expiresAt,
          secondsUntilExpiry:
            expiresAt != null ? expiresAt - Math.floor(Date.now() / 1000) : null,
          getSessionError: error ? error.message : null,
          storage:
            typeof localStorage !== "undefined"
              ? Object.keys(localStorage).filter((k) => k.startsWith("sb-")).length
              : null,
        };
      } catch (error) {
        sessionState = {
          sessionCheck: "threw",
          message: error instanceof Error ? error.message : String(error),
        };
      }
    }

    log({ side: "client", phase: "before_rpc", ...sessionState });

    try {
      const result = await next();
      log({
        side: "client",
        phase: "after_rpc",
        ok: true,
        durationMs: Date.now() - startedAt,
      });
      return result;
    } catch (error) {
      log({
        side: "client",
        phase: "after_rpc",
        ok: false,
        durationMs: Date.now() - startedAt,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  })
  .server(async ({ next }) => {
    const startedAt = Date.now();
    let request: Request | undefined;
    try {
      request = getRequest();
    } catch {
      request = undefined;
    }

    const authHeader = request?.headers.get("authorization") ?? null;
    const cookieHeader = request?.headers.get("cookie") ?? null;

    const base: Json = {
      side: "server",
      path: safeHost(request?.url),
      method: request?.method ?? null,
      hasRequest: Boolean(request),
      hasAuthHeader: Boolean(authHeader),
      authScheme: authHeader ? authHeader.split(" ")[0] : null,
      tokenSegments: authHeader
        ? authHeader.replace(/^Bearer\s+/i, "").split(".").length
        : 0,
      tokenLength: authHeader ? authHeader.replace(/^Bearer\s+/i, "").length : 0,
      hasSupabaseCookie: cookieHeader ? /(^|;\s*)sb-/.test(cookieHeader) : false,
      origin: request?.headers.get("origin") ?? null,
      referer: request?.headers.get("referer") ?? null,
      isServerFn: request?.headers.get("x-tsr-serverfn") ?? null,
      envUrlPresent: Boolean(process.env["SUPABASE_URL"]),
      envKeyPresent: Boolean(process.env["SUPABASE_PUBLISHABLE_KEY"]),
    };

    log({ ...base, phase: "before_handler" });

    try {
      const result = await next();
      log({
        side: "server",
        phase: "after_handler",
        path: base["path"],
        ok: true,
        durationMs: Date.now() - startedAt,
      });
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      log({
        ...base,
        phase: "handler_failed",
        ok: false,
        durationMs: Date.now() - startedAt,
        message,
        isAuthFailure: message.startsWith("Unauthorized"),
      });
      throw error;
    }
  });
