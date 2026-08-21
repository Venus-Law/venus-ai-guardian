export const SITE_URL = "https://venus-ai-guardian.lovable.app";

export type Crumb = { name: string; path: string };

/**
 * Builds a schema.org BreadcrumbList JSON-LD script entry for a route head().
 * "Home" is always prepended, so callers pass only the trail beneath it.
 */
export function breadcrumbScript(trail: Crumb[]) {
  const items: Crumb[] = [{ name: "Home", path: "/" }, ...trail];

  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
      })),
    }),
  };
}
