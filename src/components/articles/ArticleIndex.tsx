import { Rss } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { getArticles } from "@/lib/articles";
import { PATHS, UI, articlePath, feedPath, type Locale } from "@/lib/i18n";
import { JsonLd, PERSON_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

export function ArticleIndex({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const articles = getArticles(locale);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl(PATHS.articles[locale])}#blog`,
    name: `${ui.articles} — NanaChimi Digital`,
    description: ui.articlesIntro,
    url: absoluteUrl(PATHS.articles[locale]),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: absoluteUrl(articlePath(locale, a.slug)),
      datePublished: a.date,
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          blogJsonLd,
          breadcrumbJsonLd([
            { name: ui.home, path: locale === "de" ? "/de/" : PATHS.fde[locale] },
            { name: ui.articles, path: PATHS.articles[locale] },
          ]),
        ]}
      />
      <section className="relative overflow-hidden bg-[#111318] py-20 md:py-24">
        <div className="absolute inset-0">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              NanaChimi Digital
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl !leading-[1.05]">
              {ui.articles}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8B8F97] md:text-xl">
              {ui.articlesIntro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <LanguageSwitcher current={locale} paths={PATHS.articles} dark />
              <a
                href={feedPath(locale)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B8F97] hover:text-white"
              >
                <Rss className="h-4 w-4 text-[#FFC62C]" aria-hidden="true" />
                {ui.rss}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          {articles.length === 0 ? (
            <p className="text-center text-muted-foreground">{ui.noArticles}</p>
          ) : (
            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
