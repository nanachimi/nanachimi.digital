import { YEARS_OF_EXPERIENCE } from "@/lib/constants";

/**
 * Languages of the international part of the site (FDE page and articles).
 * The Kleingewerbe offer stays German-only under /de.
 */
export const LOCALES = ["de", "fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABEL: Record<Locale, string> = {
  de: "Deutsch",
  fr: "Français",
  en: "English",
};

export const OG_LOCALE: Record<Locale, string> = {
  de: "de_DE",
  fr: "fr_FR",
  en: "en_US",
};

/** Localized paths of the pages that exist in every language. */
export const PATHS = {
  fde: {
    de: "/de/leistungen/", // services page with the FDE offer (merged 2026-12-11)
    fr: "/fr/forward-deployed-engineer/",
    en: "/en/forward-deployed-engineer/",
  },
  articles: {
    de: "/de/artikel/",
    fr: "/fr/articles/",
    en: "/en/articles/",
  },
} as const satisfies Record<string, Record<Locale, string>>;

export function articlePath(locale: Locale, slug: string): string {
  return `${PATHS.articles[locale]}${slug}/`;
}

export function feedPath(locale: Locale): string {
  return `${PATHS.articles[locale]}feed.xml`;
}

/**
 * hreflang map for `alternates.languages`. x-default points to English when it
 * exists (international audience), otherwise German.
 */
export function languageAlternates(
  paths: Partial<Record<Locale, string>>
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of LOCALES) {
    const p = paths[locale];
    if (p) out[locale] = p;
  }
  const fallback = paths.en ?? paths.de;
  if (fallback) out["x-default"] = fallback;
  return out;
}

/** Interface texts of the article pages and the FDE page chrome. */
export const UI = {
  de: {
    articles: "Artikel",
    articlesTitle: "Artikel zu KI, Digitalisierung und Unternehmertum",
    articlesIntro:
      "Praxiswissen zu Technologie, Digitalisierung, Weiterbildung und Unternehmertum — für Entscheider, Gründer und Teams, die KI sinnvoll einsetzen wollen.",
    allArticles: "Alle Artikel",
    readingTime: (min: number) => `${min} Min. Lesezeit`,
    published: "Veröffentlicht am",
    updated: "Aktualisiert am",
    toc: "Inhalt",
    author: "Über den Autor",
    authorBio:
      `Freelance Forward Deployed Engineer und Inhaber von NanaChimi Digital. Über ${YEARS_OF_EXPERIENCE} Jahre Erfahrung mit geschäftskritischen Systemen für SAP, Accenture, die Commerzbank und das BAMF.`,
    authorLink: "Profil ansehen",
    alsoIn: "Dieser Artikel auf",
    related: "Weitere Artikel",
    readMore: "Weiterlesen",
    noArticles: "Bald erscheinen hier die ersten Artikel.",
    rss: "RSS-Feed",
    home: "Startseite",
    fde: "Forward Deployed Engineer",
    ctaTitle: "Ein KI-Projekt, das in Produktion soll?",
    ctaText:
      "Als Forward Deployed Engineer arbeite ich direkt in Ihrem Team — vom Anwendungsfall bis zum stabilen Betrieb.",
    ctaButton: "Mehr zum FDE-Einsatz",
    dateLocale: "de-DE",
  },
  fr: {
    articles: "Articles",
    articlesTitle: "Articles sur l'IA, la digitalisation et l'entrepreneuriat",
    articlesIntro:
      "Des connaissances pratiques sur la technologie, la digitalisation, la formation et l'entrepreneuriat — pour les décideurs, fondateurs et équipes qui veulent utiliser l'IA à bon escient.",
    allArticles: "Tous les articles",
    readingTime: (min: number) => `${min} min de lecture`,
    published: "Publié le",
    updated: "Mis à jour le",
    toc: "Sommaire",
    author: "À propos de l'auteur",
    authorBio:
      `Forward Deployed Engineer freelance et fondateur de NanaChimi Digital. Plus de ${YEARS_OF_EXPERIENCE} ans d'expérience sur des systèmes critiques pour SAP, Accenture, la Commerzbank et le BAMF.`,
    authorLink: "Voir le profil",
    alsoIn: "Cet article en",
    related: "Autres articles",
    readMore: "Lire l'article",
    noArticles: "Les premiers articles arrivent bientôt.",
    rss: "Flux RSS",
    home: "Accueil",
    fde: "Forward Deployed Engineer",
    ctaTitle: "Un projet d'IA à mettre en production ?",
    ctaText:
      "En tant que Forward Deployed Engineer, je travaille directement dans votre équipe — du cas d'usage jusqu'à l'exploitation stable.",
    ctaButton: "Découvrir la mission FDE",
    dateLocale: "fr-FR",
  },
  en: {
    articles: "Articles",
    articlesTitle: "Articles on AI, digital transformation and entrepreneurship",
    articlesIntro:
      "Practical insights on technology, digital transformation, learning and entrepreneurship — for decision-makers, founders and teams who want to put AI to good use.",
    allArticles: "All articles",
    readingTime: (min: number) => `${min} min read`,
    published: "Published",
    updated: "Updated",
    toc: "Contents",
    author: "About the author",
    authorBio:
      `Freelance Forward Deployed Engineer and founder of NanaChimi Digital. More than ${YEARS_OF_EXPERIENCE} years of experience building business-critical systems for SAP, Accenture, Commerzbank and the German Federal Office for Migration and Refugees (BAMF).`,
    authorLink: "View profile",
    alsoIn: "Read this article in",
    related: "More articles",
    readMore: "Read article",
    noArticles: "The first articles are coming soon.",
    rss: "RSS feed",
    home: "Home",
    fde: "Forward Deployed Engineer",
    ctaTitle: "Need an AI project shipped to production?",
    ctaText:
      "As a Forward Deployed Engineer I work inside your team — from the first use case to stable operation.",
    ctaButton: "About FDE engagements",
    dateLocale: "en-GB",
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export function formatDate(locale: Locale, isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(UI[locale].dateLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
