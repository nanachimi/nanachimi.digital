import { MetadataRoute } from "next";
import { getArticles, getTranslations } from "@/lib/articles";
import { portfolioProjects } from "@/data/portfolio";
import { services } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";
import { LOCALES, PATHS, articlePath, languageAlternates, type Locale } from "@/lib/i18n";

export const dynamic = "force-static";

const abs = (path: string) => `${SITE_CONFIG.url}${path}`;

function absLanguages(paths: Partial<Record<Locale, string>>): Record<string, string> {
  return Object.fromEntries(Object.entries(languageAlternates(paths)).map(([k, v]) => [k, abs(v)]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const germanPages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    // /leistungen/ is listed with the FDE pages below (hreflang to /en and /fr)
    ...services.map((s) => ({ path: `/leistungen/${s.slug}/`, priority: 0.9 })),
    { path: "/region/", priority: 0.9 },
    { path: "/kontakt/", priority: 0.8 },
    { path: "/ueber-mich/", priority: 0.8 },
    { path: "/portfolio/", priority: 0.6 },
    ...portfolioProjects.map((p) => ({ path: `/portfolio/${p.slug}/`, priority: 0.5 })),
    { path: "/impressum/", priority: 0.2 },
    { path: "/datenschutz/", priority: 0.2 },
    { path: "/agb/", priority: 0.2 },
  ];

  const entries: MetadataRoute.Sitemap = germanPages.map(({ path, priority }) => ({
    url: abs(`/de${path}`),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
  }));

  for (const locale of LOCALES) {
    entries.push({
      url: abs(PATHS.fde[locale]),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: absLanguages(PATHS.fde) },
    });
    const articles = getArticles(locale);
    entries.push({
      url: abs(PATHS.articles[locale]),
      lastModified: articles[0]?.updated ?? articles[0]?.date,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: absLanguages(PATHS.articles) },
    });
    for (const a of articles) {
      const translations = getTranslations(a.id);
      const paths: Partial<Record<Locale, string>> = {};
      for (const l of LOCALES) {
        const t = translations[l];
        if (t) paths[l] = articlePath(l, t.slug);
      }
      entries.push({
        url: abs(articlePath(locale, a.slug)),
        lastModified: a.updated ?? a.date,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: absLanguages(paths) },
      });
    }
  }

  return entries;
}
