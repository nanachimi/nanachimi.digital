import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { CATEGORY_LABEL, getArticles, getTranslations, type Article } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/constants";
import { LOCALES, PATHS, UI, articlePath, formatDate, type Locale } from "@/lib/i18n";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

export function articleLanguagePaths(article: Article): Partial<Record<Locale, string>> {
  const translations = getTranslations(article.id);
  const paths: Partial<Record<Locale, string>> = {};
  for (const l of LOCALES) {
    const t = translations[l];
    if (t) paths[l] = articlePath(l, t.slug);
  }
  return paths;
}

export function ArticleView({ article }: { article: Article }) {
  const { locale } = article;
  const ui = UI[locale];
  const url = absoluteUrl(articlePath(locale, article.slug));
  const languagePaths = articleLanguagePaths(article);
  const profilePath = locale === "de" ? "/de/ueber-mich/" : PATHS.fde[locale];

  const others = getArticles(locale).filter((a) => a.id !== article.id);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  const postingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: article.title,
    description: article.description,
    inLanguage: locale,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    articleSection: CATEGORY_LABEL[article.category][locale],
    keywords: article.tags.join(", "),
    image: absoluteUrl("/founder.jpg"),
    author: { "@id": PERSON_ID, "@type": "Person", name: SITE_CONFIG.founder, url: absoluteUrl(profilePath) },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${absoluteUrl(PATHS.articles[locale])}#blog` },
  };

  return (
    <>
      <JsonLd
        data={[
          postingJsonLd,
          breadcrumbJsonLd([
            { name: ui.home, path: locale === "de" ? "/de/" : PATHS.fde[locale] },
            { name: ui.articles, path: PATHS.articles[locale] },
            { name: article.title, path: articlePath(locale, article.slug) },
          ]),
        ]}
      />

      <article>
        <header className="relative overflow-hidden bg-[#111318] py-16 md:py-20">
          <div className="absolute inset-0">
            <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
          </div>
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl">
              <Link
                href={PATHS.articles[locale]}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B8F97] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {ui.allArticles}
              </Link>
              <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
                {CATEGORY_LABEL[article.category][locale]}
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl !leading-[1.1]">
                {article.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[#8B8F97] md:text-xl">{article.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#8B8F97]">
                <span className="flex items-center gap-2">
                  <Image
                    src="/founder.jpg"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <Link href={profilePath} rel="author" className="font-semibold text-white hover:text-[#FFC62C]">
                    {SITE_CONFIG.founder}
                  </Link>
                </span>
                <span>
                  {ui.published} <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
                </span>
                {article.updated && (
                  <span>
                    {ui.updated} <time dateTime={article.updated}>{formatDate(locale, article.updated)}</time>
                  </span>
                )}
                <span>{ui.readingTime(article.readingMinutes)}</span>
              </div>
              <LanguageSwitcher
                current={locale}
                paths={languagePaths}
                label={ui.alsoIn}
                dark
                className="mt-6"
              />
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-14 md:px-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            {article.headings.length >= 3 && (
              <nav aria-label={ui.toc} className="mb-12 rounded-2xl border bg-[#f8f8f6] p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{ui.toc}</p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[0.95rem]">
                  {article.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:text-[#b8860b] hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html }} />

            {/* Author */}
            <aside className="mt-16 flex flex-col gap-5 rounded-2xl border bg-white p-6 shadow-sm sm:flex-row sm:items-center">
              <Image
                src="/founder.jpg"
                alt={SITE_CONFIG.founder}
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{ui.author}</p>
                <p className="mt-1 text-lg font-bold">{SITE_CONFIG.founder}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ui.authorBio}</p>
                <Link
                  href={profilePath}
                  className="mt-3 inline-flex items-center text-sm font-semibold hover:text-[#b8860b]"
                >
                  {ui.authorLink}
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            {/* FDE call to action */}
            <aside className="mt-8 rounded-2xl bg-[#111318] p-8 text-white">
              <p className="text-xl font-bold">{ui.ctaTitle}</p>
              <p className="mt-2 leading-relaxed text-[#8B8F97]">{ui.ctaText}</p>
              <Link
                href={PATHS.fde[locale]}
                className="mt-5 inline-flex items-center rounded-xl bg-[#FFC62C] px-5 py-3 text-sm font-bold text-[#111318] hover:bg-[#e6b228]"
              >
                {ui.ctaButton}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#f8f8f6] py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">{ui.related}</h2>
            <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
