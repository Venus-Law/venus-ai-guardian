/**
 * Utilities for validating external tool links (e.g. Perplexity computer
 * pages) so the UI can show a graceful fallback when a link is missing or
 * malformed.
 *
 * Note: a live reachability probe for a third-party HTML page is not reliable
 * from our origin — cross-origin `no-cors` requests to hosts that send
 * restrictive response headers (e.g. Perplexity) are blocked by the browser
 * even when the page is fine, producing false negatives, and an opaque
 * success cannot distinguish a 200 from a 404. So we validate the URL shape
 * and surface a user-facing helper for the "fails to load" case instead.
 */

/** A non-empty https URL with a resolvable hostname. */
export function isValidExternalUrl(href?: string): boolean {
  if (!href || !href.startsWith("https://")) return false;
  try {
    const url = new URL(href);
    return Boolean(url.hostname);
  } catch {
    return false;
  }
}
