import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { regionCities } from "@/data/region";
import { CTASection } from "@/components/sections/CTASection";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "KI-Beratung & Automatisierung von Frankfurt bis Freiburg — Mannheim, Stuttgart, Karlsruhe, Kehl",
  description:
    "KI-Beratung, Entwicklung und Automatisierung vor Ort zwischen Frankfurt und Freiburg: Mannheim, Stuttgart, Karlsruhe, Ettlingen, Rastatt, Baden-Baden und Kehl. Kostenloses Erstgespräch per Video oder vor Ort.",
  alternates: { canonical: "/de/region/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  url: `${SITE_CONFIG.url}/de/region/`,
  description: SITE_CONFIG.description,
  areaServed: regionCities.map((c) => ({ "@type": "City", name: c.name })),
};

export default function RegionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#111318] py-20 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Region
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl !leading-[1.05]">
              KI-Beratung &amp; Automatisierung von Frankfurt bis Freiburg
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8B8F97]">
              Vor Ort arbeite ich entlang der Achse Frankfurt – Mannheim – Stuttgart – Karlsruhe –
              Baden-Baden – Kehl – Freiburg: als Forward Deployed Engineer in Ihrem Team
              oder für Kleingewerbe, die Abläufe mit KI vereinfachen wollen. Gespräche
              finden per Video statt, auf Wunsch auch vor Ort; remote arbeite ich
              überall.
            </p>
            <Link
              href="/de/leistungen/"
              className="mt-6 inline-flex items-center text-sm font-semibold text-[#FFC62C] hover:underline"
            >
              Leistungen für Unternehmen: Beratung, FDE, Integration
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <nav aria-label="Städte" className="mt-8 flex flex-wrap gap-2">
              {regionCities.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-4 py-2 text-sm text-white/80 hover:border-[#FFC62C]/40 hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FFC62C]" />
                  {c.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl space-y-14">
            {regionCities.map((city) => (
              <article key={city.id} id={city.id} className="scroll-mt-24">
                <h2 className="text-2xl font-bold md:text-3xl">
                  KI-Beratung &amp; Automatisierung in {city.name}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {city.intro}
                </p>
                <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Typische Aufgaben, die KI übernehmen kann
                </h3>
                <ul className="mt-3 space-y-2">
                  {city.useCases.map((u) => (
                    <li key={u} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#FFC62C]" />
                      <span className="text-muted-foreground">{u}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-4xl rounded-2xl border bg-[#f8f8f6] p-8">
            <h2 className="text-xl font-bold">Ihr Ort ist nicht dabei?</h2>
            <p className="mt-2 text-muted-foreground">
              Auch Orte dazwischen gehören dazu, etwa Darmstadt, Heidelberg,
              Pforzheim, Bruchsal, Bühl, Achern oder Offenburg. Das Erstgespräch findet
              ohnehin per Video statt.
            </p>
            <Link
              href="/de/leistungen/erstgespraech/"
              className="mt-4 inline-flex items-center text-sm font-semibold hover:text-[#FFC62C]"
            >
              Zum kostenlosen Erstgespräch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
