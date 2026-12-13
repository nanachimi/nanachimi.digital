import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, articleLanguagePaths } from "@/components/articles/ArticleView";
import { getArticle, getArticles } from "@/lib/articles";
import { OG_LOCALE, articlePath, feedPath, languageAlternates } from "@/lib/i18n";

export function generateStaticParams() {
  return getArticles("fr").map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle("fr", params.slug);
  if (!article) return {};
  const url = articlePath("fr", article.slug);
  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    authors: [{ name: "Achille Nana Chimi" }],
    alternates: {
      canonical: url,
      languages: languageAlternates(articleLanguagePaths(article)),
      types: { "application/rss+xml": feedPath("fr") },
    },
    openGraph: {
      type: "article",
      locale: OG_LOCALE.fr,
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: ["Achille Nana Chimi"],
      tags: article.tags,
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const article = getArticle("fr", params.slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
