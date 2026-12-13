import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { OG_LOCALE, PATHS, UI, feedPath, languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: UI.en.articlesTitle,
  description: UI.en.articlesIntro,
  alternates: {
    canonical: PATHS.articles.en,
    languages: languageAlternates(PATHS.articles),
    types: { "application/rss+xml": feedPath("en") },
  },
  openGraph: { type: "website", locale: OG_LOCALE.en, url: PATHS.articles.en },
};

export default function Page() {
  return <ArticleIndex locale="en" />;
}
