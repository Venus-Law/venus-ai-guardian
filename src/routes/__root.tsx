import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import headingFont from "@/assets/fonts/space-grotesk-latin.woff2.asset.json";
import bodyFont from "@/assets/fonts/dm-sans-latin.woff2.asset.json";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  redirect,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/CookieConsent";
import { Breadcrumbs } from "@/components/Breadcrumbs";

function NotFoundComponent() {
  useEffect(() => {
    document.title = "Page Not Found | Venus AI";
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Links pasted into posts sometimes pick up a closing bracket (e.g. "/venus-shield)").
  // No page address ends with one, so send those visitors to the intended page.
  beforeLoad: ({ location }) => {
    const cleaned = location.pathname.replace(/(?:\)|%29)+$/i, "");
    if (cleaned !== location.pathname) {
      throw redirect({ href: (cleaned || "/") + location.searchStr + (location.hash ? `#${location.hash}` : ""), statusCode: 301 });
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
       { title: "Venus AI | AI Governance & Implementation for Regulated Industries" },
      {
        name: "description",
        content:
           "AI governance, strategy, implementation, and autonomous-agent controls for highly regulated industries.",
      },
      { name: "author", content: "Venus AI LLC" },
      { name: "google-site-verification", content: "76Lzj1nkYN0xRV6CI1vk4WU227mrOegth7BgalwdAFY" },
      { property: "og:site_name", content: "Venus AI" },
      // Sitewide fallbacks; every content route overrides these with its own values.
      { property: "og:title", content: "Venus AI | AI Governance & Implementation for Regulated Industries" },
      {
        property: "og:description",
        content:
          "AI governance, strategy, implementation, and autonomous-agent controls for highly regulated industries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://venusaipros.com/#website",
          name: "Venus AI",
          url: "https://venusaipros.com",
          publisher: { "@id": "https://venusaipros.com/#organization" },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: "https://venusaipros.com/search?q={search_term_string}",
            },
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
           "@type": "Organization",
          "@id": "https://venusaipros.com/#organization",
          name: "Venus AI LLC",
          alternateName: "Venus AI",
          description:
             "AI governance, strategy, implementation, and autonomous-agent controls for highly regulated industries.",
          url: "https://venusaipros.com",
          telephone: "+1-408-418-8015",
          email: "info@venusaipros.com",
          image: "https://venusaipros.com/favicon.png",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Silicon Valley",
            addressRegion: "CA",
            addressCountry: "US",
          },
          areaServed: [
            { "@type": "State", name: "California" },
            { "@type": "Country", name: "United States" },
          ],
          knowsAbout: [
             "AI Strategy",
             "AI Implementation",
            "Artificial Intelligence Governance",
            "AI Risk Management",
            "Responsible AI",
            "AI Agent Governance",
            "Human Oversight of AI",
          ],
          sameAs: [],
        }),
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preload", as: "font", type: "font/woff2", href: headingFont.url, crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: bodyFont.url, crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Second Search Console owner: head() keeps only one meta per name, so this one is rendered directly. */}
        <meta name="google-site-verification" content="EdjWBO8Mt6rHecFurxbgxJ8W3o7OYHTGIbqkfHtP-r4" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Breadcrumbs />
      <Outlet />
      <CookieConsent />
      <Toaster />
    </QueryClientProvider>
  );
}
