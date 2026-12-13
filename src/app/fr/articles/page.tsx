import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { OG_LOCALE, PATHS, UI, feedPath, languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: UI.fr.articlesTitle,
  description: UI.fr.articlesIntro,
  alternates: {
    canonical: PATHS.articles.fr,
    languages: languageAlternates(PATHS.articles),
    types: { "application/rss+xml": feedPath("fr") },
  },
  openGraph: { type: "website", locale: OG_LOCALE.fr, url: PATHS.articles.fr },
};

export default function Page() {
  return <ArticleIndex locale="fr" />;
}
