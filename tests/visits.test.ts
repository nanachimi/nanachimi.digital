import { describe, it, expect } from "vitest";
import { sourceOf, visitFromRequest } from "../worker/visits";

const CHROME = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

function page(url: string, headers: Record<string, string> = {}, method = "GET") {
  return new Request(url, {
    method,
    headers: { "user-agent": CHROME, "sec-fetch-dest": "document", "sec-fetch-mode": "navigate", ...headers },
  });
}

const NOW = new Date("2026-12-15T10:00:00Z");

describe("visitor sources", () => {
  it("records the referring site's host only, never the full URL", () => {
    const v = visitFromRequest(page("https://nanachimi.digital/de/", { referer: "https://www.delph-yann.eu/projets/x?id=1" }), NOW);
    expect(v).toMatchObject({ day: "2026-12-15", path: "/de", source: "delph-yann.eu", device: "desktop" });
  });

  it("classifies direct visits and the site's own pages", () => {
    expect(sourceOf(null)).toBe("direkt");
    expect(sourceOf("not a url")).toBe("direkt");
    expect(sourceOf("https://nanachimi.digital/de/artikel/")).toBe("intern");
    expect(sourceOf("https://www.nanachimi.digital/")).toBe("intern");
    expect(sourceOf("https://www.google.com/")).toBe("google.com");
  });

  it("keeps utm parameters, cleaned and shortened", () => {
    const v = visitFromRequest(
      page("https://nanachimi.digital/?utm_source=Delph-Yann.eu&utm_medium=referral&utm_campaign=made%20by<script>"),
      NOW,
    );
    expect(v).toMatchObject({ path: "/", utmSource: "delph-yann.eu", utmMedium: "referral", utmCampaign: "madebyscript" });
  });

  it("detects mobile devices", () => {
    expect(visitFromRequest(page("https://nanachimi.digital/de/", { "user-agent": IPHONE }), NOW)?.device).toBe("mobil");
  });

  it("ignores everything that is not a page load by a person", () => {
    const ignored = [
      page("https://nanachimi.digital/de/", {}, "POST"),
      page("https://nanachimi.digital/api/bookings/available"),
      page("https://nanachimi.digital/_next/static/chunk.js"),
      page("https://nanachimi.digital/founder.jpg", { "sec-fetch-dest": "image" }),
      page("https://nanachimi.digital/de/", { "sec-purpose": "prefetch" }),
      page("https://nanachimi.digital/de/", { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" }),
      page("https://nanachimi.digital/de/", { "user-agent": "LinkedInBot/1.0" }),
      page("https://nanachimi.digital/de/", { "user-agent": "curl/8.7.1" }),
      page("https://nanachimi.digital/de/", { "user-agent": "" }),
    ];
    for (const r of ignored) expect(visitFromRequest(r, NOW), r.url).toBeNull();
  });

  it("falls back to the Accept header for browsers without Sec-Fetch headers", () => {
    const r = new Request("https://nanachimi.digital/de/", { headers: { "user-agent": CHROME, accept: "text/html,*/*" } });
    expect(visitFromRequest(r, NOW)?.source).toBe("direkt");
    const img = new Request("https://nanachimi.digital/og.png", { headers: { "user-agent": CHROME, accept: "image/*" } });
    expect(visitFromRequest(img, NOW)).toBeNull();
  });
});
