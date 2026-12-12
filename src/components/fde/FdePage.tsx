import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, CalendarDays, Check, Search, Send, Shield, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import RevealContact from "@/components/kontakt/RevealContact";
import { ProjectInquiryForm } from "@/components/inquiry/ProjectInquiryForm";
import { fdeContent } from "@/data/fde";
import { services } from "@/data/services";
import { articlePath } from "@/lib/i18n";
import { getArticles, getTranslations } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/constants";
import { PATHS, UI, type Locale } from "@/lib/i18n";
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const BOOKING_PATH = "/de/kontakt/#termin";
const serviceIcons: Record<string, React.ElementType> = { Search, Workflow, Bot, Shield };

const KLEINGEWERBE = {
  title: "KI-Automatisierung für Kleingewerbe",
  intro:
    "Für Handwerksbetriebe, Praxen, Büros und Dienstleister in Karlsruhe, Rastatt, Ettlingen, Baden-Baden und Kehl: weniger Routinearbeit, mehr Zeit für Kunden — von der Analyse bis zum laufenden Betrieb.",
  region: "Mehr zur Region",
};

/**
 * Services + Forward Deployed Engineer page. German: /de/leistungen/ (with the
 * Kleingewerbe offer); English and French: /en|fr/forward-deployed-engineer/.
 */
export function FdePage({ locale }: { locale: Locale }) {
  const c = fdeContent[locale];
  const ui = UI[locale];
  const latest = getArticles(locale).slice(0, 3);
  const articleHref = (id?: string) => {
    const t = id ? getTranslations(id)[locale] : undefined;
    return t ? articlePath(locale, t.slug) : undefined;
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(PATHS.fde[locale])}#service`,
    name: c.metaTitle,
    serviceType: ["Forward Deployed Engineering", ...c.areas.items.map((a) => a.title)],
    description: c.metaDescription,
    url: absoluteUrl(PATHS.fde[locale]),
    inLanguage: locale,
    provider: { "@id": PERSON_ID },
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Belgium" },
      { "@type": "Country", name: "Luxembourg" },
      { "@type": "Country", name: "Switzerland" },
      { "@type": "Country", name: "Austria" },
    ],
    availableLanguage: ["de", "en", "fr"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: c.areas.title,
      itemListElement: c.areas.items.map((a) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${absoluteUrl(PATHS.fde[locale])}#${a.id}`,
          name: a.title,
          description: a.text,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd,
          faqJsonLd(c.faq.items),
          breadcrumbJsonLd([
            { name: "NanaChimi Digital", path: "/de/" },
            { name: locale === "de" ? "Leistungen" : "Forward Deployed Engineer", path: PATHS.fde[locale] },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#111318] py-20 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
          <div className="absolute -bottom-[100px] -left-[100px] h-[400px] w-[400px] rounded-full bg-[#FFC62C]/[0.03] blur-[100px]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-12 md:flex-row md:items-center md:gap-16">
            <div className="flex-1">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">{c.eyebrow}</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl !leading-[1.05]">
                {c.h1}
                <br />
                <span className="text-[#FFC62C]">{c.h1Accent}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8B8F97] md:text-xl">{c.intro}</p>
              <ul className="mt-8 grid max-w-2xl gap-x-6 gap-y-2 text-sm text-[#b9bcc2] sm:grid-cols-2">
                {c.facts.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#FFC62C]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex max-w-2xl flex-wrap gap-2" aria-label={c.areas.title}>
                {c.keywords.map((k) => (
                  <li key={k.label}>
                    <a
                      href={k.href}
                      className="inline-block rounded-full border border-white/15 px-3 py-1 text-sm font-medium text-white/85 transition-colors hover:border-[#FFC62C] hover:text-[#FFC62C]"
                    >
                      {k.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-xl bg-[#FFC62C] px-8 text-base font-bold text-[#111318] shadow-[0_0_30px_rgba(255,198,44,0.3)] hover:bg-[#e6b228]"
                >
                  <a href="#projekt" data-cta="project-request">
                    <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                    {c.primaryCta}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-14 rounded-xl px-8 text-base text-[#b9bcc2] hover:bg-white/5 hover:text-white"
                >
                  <Link href={BOOKING_PATH} data-cta="fde-booking">
                    <CalendarDays className="mr-2 h-5 w-5" aria-hidden="true" />
                    {c.secondaryCta}
                  </Link>
                </Button>
              </div>
              {c.bookingNote && <p className="mt-3 text-xs text-[#6a6e76]">{c.bookingNote}</p>}
              <LanguageSwitcher current={locale} paths={PATHS.fde} dark className="mt-8" />
            </div>
            <div className="shrink-0 self-center">
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#FFC62C]/30 to-[#FFC62C]/5 blur-md" />
                <Image
                  src="/founder.jpg"
                  alt={`${SITE_CONFIG.founder}, Forward Deployed Engineer`}
                  width={300}
                  height={300}
                  priority
                  className="relative h-[220px] w-[220px] rounded-2xl object-cover shadow-2xl md:h-[300px] md:w-[300px]"
                />
              </div>
              <p className="mt-4 text-center font-semibold text-white">{SITE_CONFIG.founder}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service areas (keywords) */}
      <section id="leistungsbereiche" className="scroll-mt-20 py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.areas.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{c.areas.intro}</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.areas.items.map((a) => (
              <article key={a.id} id={a.id} className="scroll-mt-24 rounded-2xl border bg-white p-6 shadow-sm">
                <span className="inline-block rounded-full bg-[#FFC62C]/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#8a6500]">
                  {a.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Definition (answer-first for search engines and AI assistants) */}
      <section id="was-ist-ein-fde" className="scroll-mt-20 bg-[#f8f8f6] py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.definition.title}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {c.definition.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">{c.when.title}</h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
            {c.when.items.map((item) => (
              <div key={item.title} className="rounded-2xl border bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope — each step links to its in-depth article */}
      <section className="bg-[#f8f8f6] py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.scope.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{c.scope.intro}</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.scope.items.map((item, i) => {
              const href = articleHref(item.article);
              return (
                <div key={item.title} className="flex flex-col rounded-2xl border bg-white p-6 shadow-sm">
                  <span className="text-sm font-black text-[#FFC62C]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{item.text}</p>
                  {href && (
                    <Link href={href} className="mt-4 inline-flex items-center text-sm font-semibold hover:text-[#b8860b]">
                      {c.scope.readMore}
                      <span className="sr-only">: {item.title}</span>
                      <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mx-auto mt-12 max-w-4xl text-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{c.stack.title}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {c.stack.items.map((s) => (
                <li key={s} className="rounded-full border bg-white px-3 py-1.5 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#111318] py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-3xl font-black tracking-tight text-white md:text-4xl">{c.process.title}</h2>
          <ol className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-4">
            {c.process.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC62C] font-black text-[#111318]">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-[#8B8F97]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* German only: the Kleingewerbe offer (detail pages under /de/leistungen/<slug>/) */}
      {locale === "de" && (
        <section id="kleingewerbe" className="scroll-mt-20 py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{KLEINGEWERBE.title}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{KLEINGEWERBE.intro}</p>
            </div>
            <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] || Workflow;
                return (
                  <Link
                    key={service.slug}
                    href={`/de/leistungen/${service.slug}/`}
                    className="group flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC62C]/10 text-[#FFC62C]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>
                    <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#393E46] group-hover:text-[#b8860b]">
                      Details
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
            <p className="mt-8 text-center">
              <Link href="/de/region/" className="inline-flex items-center font-semibold hover:text-[#b8860b]">
                {KLEINGEWERBE.region}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* Why + engagement */}
      <section id="warum" className="scroll-mt-20 bg-[#f8f8f6] py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.why.title}</h2>
              <div className="mt-8 space-y-6">
                {c.why.items.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#FFC62C]" aria-hidden="true" />
                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/de/portfolio/"
                className="mt-8 inline-flex items-center font-semibold hover:text-[#b8860b]"
              >
                {c.why.portfolioLink}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.engagement.title}</h2>
              <div className="mt-8 space-y-4">
                {c.engagement.items.map((item) => (
                  <div key={item.title} className="rounded-2xl border bg-white p-6 shadow-sm">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-semibold">{c.engagement.terms}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">{c.faq.title}</h2>
            <div className="mt-10 space-y-4">
              {c.faq.items.map((item) => (
                <details key={item.question} className="group rounded-2xl border bg-[#f8f8f6] p-6">
                  <summary className="cursor-pointer list-none text-lg font-bold marker:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.question}
                      <span className="text-[#FFC62C] transition-transform group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest articles */}
      {latest.length > 0 && (
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.articlesTitle}</h2>
              <Link href={PATHS.articles[locale]} className="inline-flex items-center font-semibold hover:text-[#b8860b]">
                {ui.allArticles}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latest.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Project request (no prices on the site: the visitor states budget and scope) */}
      <section id="projekt" className="scroll-mt-16 bg-[#111318] py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl bg-white p-6 shadow-2xl md:p-10">
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">{c.cta.title}</h2>
              <p className="mt-3 text-muted-foreground">{c.cta.text}</p>
              <div className="mt-8">
                <ProjectInquiryForm locale={locale} />
              </div>
            </div>
            <aside className="space-y-6 text-white">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <CalendarDays className="h-6 w-6 text-[#FFC62C]" aria-hidden="true" />
                <p className="mt-3 font-bold">{c.secondaryCta}</p>
                <p className="mt-1 text-sm text-[#8B8F97]">{c.process.steps[0].text}</p>
                <Link
                  href={BOOKING_PATH}
                  data-cta="fde-booking"
                  className="mt-4 inline-flex items-center font-semibold text-[#FFC62C] hover:underline"
                >
                  {c.secondaryCta}
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
                {c.bookingNote && <p className="mt-2 text-xs text-[#6a6e76]">{c.bookingNote}</p>}
              </div>
              <div className="rounded-2xl bg-white p-5 text-[#111318]">
                <RevealContact
                  type="email"
                  encoded={Buffer.from(SITE_CONFIG.contactEmail).toString("base64")}
                  label={c.cta.email}
                  revealLabel={c.cta.reveal}
                />
              </div>
              <LanguageSwitcher current={locale} paths={PATHS.fde} dark />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
