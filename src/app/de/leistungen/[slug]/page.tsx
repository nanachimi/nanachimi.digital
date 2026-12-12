import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  CalendarDays,
  Check,
  Search,
  Shield,
  Users,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/cta/WhatsAppButton";
import { services } from "@/data/services";
import { REGION_CITIES, SITE_CONFIG } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = { Search, Workflow, Bot, Shield };

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.shortDescription,
    alternates: { canonical: `/de/leistungen/${service.slug}/` },
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] || Workflow;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: { "@type": "ProfessionalService", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    areaServed: REGION_CITIES.map((city) => ({ "@type": "City", name: city })),
    url: `${SITE_CONFIG.url}/de/leistungen/${service.slug}/`,
  };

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
          <Link
            href="/de/leistungen"
            className="inline-flex items-center gap-2 text-sm text-[#8B8F97] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Alle Leistungen
          </Link>
          <div className="flex items-start gap-6">
            <div className="hidden md:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFC62C]/10">
              <Icon className="h-8 w-8 text-[#FFC62C]" />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl !leading-[1.05]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#8B8F97]">
                {service.shortDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  label="Per WhatsApp anfragen"
                  message={`Hallo, ich interessiere mich für „${service.title}“. Können wir kurz sprechen?`}
                  className="h-14 px-8 text-base font-bold bg-[#FFC62C] text-[#111318] hover:bg-[#e6b228] rounded-xl"
                />
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-14 px-8 text-base text-[#8B8F97] hover:text-white hover:bg-white/5 rounded-xl"
                >
                  <Link href="/de/kontakt#termin">
                    <CalendarDays className="mr-2 h-5 w-5" />
                    Termin buchen
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal for */}
      <section className="py-14 md:py-16 bg-[#f8f8f6]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Ideal für
            </p>
            <p className="mt-4 text-xl leading-relaxed text-muted-foreground">
              {service.idealFor}
            </p>
          </div>
        </div>
      </section>

      {/* Features + sidebar */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 className="text-2xl font-bold">Was ist enthalten?</h2>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC62C]/10">
                      <Check className="h-3 w-3 text-[#FFC62C]" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 text-2xl font-bold">Beispiele aus dem Alltag</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {service.examples.map((ex) => (
                  <div key={ex.title} className="rounded-xl border p-5">
                    <h3 className="font-bold">{ex.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {ex.description}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-14 text-2xl font-bold">So läuft es ab</h2>
              <div className="mt-6">
                {service.process.map((step, i) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFC62C] text-sm font-bold text-[#111318]">
                        {step.step}
                      </div>
                      {i < service.process.length - 1 && (
                        <div className="w-px flex-1 bg-[#FFC62C]/20 my-1" />
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="font-bold">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl border-2 border-[#FFC62C] bg-[#111318] p-6 text-center">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FFC62C]">
                  Ihr Angebot
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b9bcc2]">
                  Umfang und Kosten richten sich nach Ihren Abläufen. Sie erhalten
                  vorab ein klares Angebot — oder nennen Sie Ihr Budget direkt in
                  der Projektanfrage.
                </p>
                <WhatsAppButton
                  label="Per WhatsApp anfragen"
                  message={`Hallo, ich interessiere mich für „${service.title}“. Können wir kurz sprechen?`}
                  className="mt-6 w-full bg-[#FFC62C] text-[#111318] hover:bg-[#e6b228] font-semibold"
                />
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full border-white/[0.15] bg-transparent text-white hover:bg-white/[0.05] hover:text-white"
                >
                  <Link href="/de/kontakt#termin">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    Termin buchen
                  </Link>
                </Button>
              </div>

              <div className="rounded-xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-[#FFC62C]" />
                  <h3 className="font-bold">Für wen?</h3>
                </div>
                <ul className="space-y-2">
                  {service.targetGroups.map((target) => (
                    <li key={target} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC62C]" />
                      {target}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border bg-[#f8f8f6] p-5 text-sm text-muted-foreground">
                Für Betriebe in {REGION_CITIES.slice(0, -1).join(", ")} und{" "}
                {REGION_CITIES[REGION_CITIES.length - 1]}.{" "}
                <Link href="/de/region" className="font-medium text-foreground underline underline-offset-4">
                  Zur Region
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
