import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { OG_LOCALE, PATHS, UI, feedPath, languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: UI.de.articlesTitle,
  description: UI.de.articlesIntro,
  alternates: {
    canonical: PATHS.articles.de,
    languages: languageAlternates(PATHS.articles),
    types: { "application/rss+xml": feedPath("de") },
  },
  openGraph: { type: "website", locale: OG_LOCALE.de, url: PATHS.articles.de },
};

export default function Page() {
  return <ArticleIndex locale="de" />;
}
