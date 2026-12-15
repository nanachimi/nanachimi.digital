/**
 * First-party, server-side measurement of where visitors come from.
 *
 * One row per page load that reaches the server (the landing page of a visit —
 * later clicks inside the site are client-side navigations and are not counted).
 * No cookies, no script, nothing read from or stored on the device: the Worker
 * only looks at the HTTP request the browser sends anyway. Stored: day, path,
 * the referring site's host (never the full URL), utm_* parameters of the link,
 * country (derived by Cloudflare; the IP address itself is not stored) and
 * device class. None of this identifies a person.
 */

export interface Visit {
  day: string; // YYYY-MM-DD (UTC)
  path: string;
  source: string; // referring host, "direkt" (no referrer) or "intern" (own site)
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  country: string | null;
  device: "mobil" | "desktop";
}

/** Deleted by the scheduled handler after this many days (about 13 months). */
export const VISIT_RETENTION_DAYS = 400;

const OWN_HOSTS = new Set(["nanachimi.digital", "www.nanachimi.digital", "localhost", "127.0.0.1"]);

const BOT_UA =
  /bot|crawl|spider|slurp|preview|fetch|monitor|uptime|lighthouse|headless|curl|wget|python|httpclient|java\/|go-http|okhttp|facebookexternalhit|whatsapp|embedly|validator/i;

function param(url: URL, name: string): string | null {
  const v = url.searchParams.get(name);
  if (!v) return null;
  const cleaned = v.toLowerCase().replace(/[^a-z0-9._\-]/g, "").slice(0, 60);
  return cleaned || null;
}

/** Host of the referring page, normalised ("www." removed). */
export function sourceOf(referer: string | null): string {
  if (!referer) return "direkt";
  try {
    const host = new URL(referer).hostname.toLowerCase().replace(/^www\./, "");
    if (!host) return "direkt";
    return OWN_HOSTS.has(host) || OWN_HOSTS.has(`www.${host}`) ? "intern" : host.slice(0, 100);
  } catch {
    return "direkt";
  }
}

/**
 * Returns the visit to record for a request, or null when it is not a page
 * load by a person (assets, API calls, prefetches, bots, non-GET).
 */
export function visitFromRequest(request: Request, now = new Date()): Visit | null {
  if (request.method !== "GET") return null;
  const url = new URL(request.url);
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_next/")) return null;
  // Page loads only: modern browsers send Sec-Fetch-Dest: document; fall back to Accept.
  const dest = request.headers.get("sec-fetch-dest");
  if (dest ? dest !== "document" : !(request.headers.get("accept") ?? "").includes("text/html")) return null;
  const purpose = `${request.headers.get("sec-purpose") ?? ""} ${request.headers.get("purpose") ?? ""}`;
  if (/prefetch|prerender/i.test(purpose)) return null;
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT_UA.test(ua)) return null;

  const cf = (request as Request & { cf?: { country?: unknown } }).cf;
  const country = typeof cf?.country === "string" && /^[A-Z]{2}$/.test(cf.country) ? cf.country : null;

  return {
    day: now.toISOString().slice(0, 10),
    path: (url.pathname.replace(/\/+$/, "") || "/").slice(0, 200),
    source: sourceOf(request.headers.get("referer")),
    utmSource: param(url, "utm_source"),
    utmMedium: param(url, "utm_medium"),
    utmCampaign: param(url, "utm_campaign"),
    country,
    device: /mobi|android|iphone|ipad/i.test(ua) ? "mobil" : "desktop",
  };
}
