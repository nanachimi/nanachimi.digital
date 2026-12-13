import { getArticles } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/constants";
import { PATHS, UI, articlePath, feedPath, type Locale } from "@/lib/i18n";

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** RSS 2.0 feed of the articles in one language (full text, for readers and crawlers). */
export function rssFeed(locale: Locale): Response {
  const ui = UI[locale];
  const base = SITE_CONFIG.url;
  const articles = getArticles(locale);
  const items = articles
    .map((a) => {
      const url = `${base}${articlePath(locale, a.slug)}`;
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${a.date}T08:00:00Z`).toUTCString()}</pubDate>
      <dc:creator>${esc(SITE_CONFIG.founder)}</dc:creator>
      <category>${esc(a.category)}</category>
      <description>${esc(a.description)}</description>
      <content:encoded><![CDATA[${a.html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`${ui.articles} — ${SITE_CONFIG.name}`)}</title>
    <link>${base}${PATHS.articles[locale]}</link>
    <atom:link href="${base}${feedPath(locale)}" rel="self" type="application/rss+xml" />
    <description>${esc(ui.articlesIntro)}</description>
    <language>${locale}</language>
${articles[0] ? `    <lastBuildDate>${new Date(`${articles[0].updated ?? articles[0].date}T08:00:00Z`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
