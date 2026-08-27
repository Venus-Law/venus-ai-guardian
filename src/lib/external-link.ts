/**
 * Utilities for validating and probing external tool links (e.g. Perplexity
 * computer pages) so the UI can show a graceful fallback when a link is
 * missing, malformed, or unreachable.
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

/**
 * Best-effort reachability probe for an external URL.
 *
 * Uses a `no-cors` request so it works against third-party hosts that do not
 * send CORS headers. A resolved (opaque) response means the host answered;
 * a network error or timeout means the link is unreachable. A 404 on a
 * cross-origin page still resolves opaquely, so this catches host/network
 * failures rather than per-page errors — the UI treats an unreachable host
 * as "link not responding" and offers a fallback.
 */
export async function probeExternalUrl(
  href: string,
  timeoutMs = 6000,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    await fetch(href, {
      method: "GET",
      mode: "no-cors",
      cache: "no-store",
      signal: controller.signal,
    });
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
