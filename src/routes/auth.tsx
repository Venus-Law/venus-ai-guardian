import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { getAdminStatus } from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";


export const Route = createFileRoute("/auth")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): { next?: string } => {
    const next = search["next"];
    return typeof next === "string" && next.startsWith("/") ? { next } : {};
  },
  head: () => ({
    meta: [
      { title: "Sign In | Venus AI Consulting" },
      { name: "description", content: "Secure sign-in for Venus AI Consulting staff to access internal firm tools." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Staff Sign In | Venus AI Consulting" },
      { property: "og:description", content: "Secure sign-in for Venus AI Consulting staff." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { next } = Route.useSearch();
  const checkAdmin = useServerFn(getAdminStatus);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [adminState, setAdminState] = useState<"unknown" | "checking" | "admin" | "not-admin">(
    "unknown",
  );

  const [googleLoading, setGoogleLoading] = useState(false);

  async function resolveAccess() {
    setAdminState("checking");
    try {
      const status = await checkAdmin({});
      if (status.isAdmin) {
        setAdminState("admin");
        if (next) {
          window.location.href = next;
          return;
        }
        await navigate({ to: "/admin" });
      } else {
        setAdminState("not-admin");
        await navigate({ to: "/portal" });
      }
    } catch {
      setAdminState("not-admin");
    }
  }

  useEffect(() => {
    let active = true;
    void (async () => {
      const { data } = await supabase.auth.getUser();
      if (!active || !data.user) return;
      setSessionEmail(data.user.email ?? null);
      await resolveAccess();
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
    setSessionEmail(null);
    setAdminState("unknown");
  }

  async function onGoogleSignIn() {
    setGoogleLoading(true);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) throw result.error;
      // If redirected, the browser navigates away. Otherwise session is set.
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Google sign-in failed.");
      setGoogleLoading(false);
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setSessionEmail(data.user?.email ?? email);
        await resolveAccess();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}${next ?? "/admin"}` },
        });
        if (error) throw error;
        if (data.session) {
          setSessionEmail(data.user?.email ?? email);
          await resolveAccess();
        } else {
          toast.success("Check your email to confirm your account, then sign in.");
          setMode("signin");
        }
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (sessionEmail && adminState !== "unknown") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-primary px-4 py-24">
        <div className="w-full max-w-md rounded-lg bg-background p-8 shadow-xl">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight text-primary">
            Venus AI Consulting
          </Link>
          <h1 className="mt-6 font-display text-2xl font-semibold text-foreground">
            {adminState === "checking"
              ? "Checking your access…"
              : adminState === "admin"
                ? "Administrator access confirmed"
                : "No administrator access"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Signed in as {sessionEmail}.
            {adminState === "not-admin"
              ? " This account does not have administrator access, but you can use your client portal to submit inquiries and assessments and follow their status."
              : ""}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {adminState === "admin" ? (
              <Button onClick={() => navigate({ to: "/admin" })}>Go to the admin dashboard</Button>
            ) : null}
            {adminState === "not-admin" ? (
              <>
                <Button onClick={() => navigate({ to: "/portal" })}>Go to your client portal</Button>
                <Button variant="outline" onClick={resolveAccess}>
                  Check again
                </Button>
              </>
            ) : null}
            <Button variant="ghost" onClick={handleSignOut}>
              Sign out
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-4 py-24">
      <div className="w-full max-w-md rounded-lg bg-background p-8 shadow-xl">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight text-primary">
          Venus AI Consulting
        </Link>
        <h1 className="mt-6 font-display text-2xl font-semibold text-foreground">
          {mode === "signin" ? "Sign in" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Clients: sign in or create an account to submit inquiries and assessments and follow their
          review status. Staff land on the admin dashboard.
        </p>


        <Button
          type="button"
          variant="outline"
          className="w-full gap-2"
          disabled={googleLoading || loading}
          onClick={onGoogleSignIn}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
            <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
          </svg>
          {googleLoading ? "Please wait…" : "Continue with Google"}
        </Button>

        <div className="relative py-1">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">or</span>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Sign up"}
          </Button>
        </form>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}
