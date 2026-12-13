import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Award,
  Shield,
  GraduationCap,
  MapPin,
  Globe,
  Code2,
  Compass,
  Sparkles,
  ArrowRight,
  TestTube,
  Database,
  Container,
  Search,
  UserCheck,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { WhatsAppButton } from "@/components/cta/WhatsAppButton";
import { ProfileVisual } from "@/components/about/ProfileVisual";
import { REGION_LABEL, SITE_CONFIG, YEARS_OF_EXPERIENCE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Über mich — Achille Nana Chimi, Forward Deployed Engineer & KI-Automatisierung",
  description:
    `Achille Nana Chimi, Inhaber von NanaChimi Digital: über ${YEARS_OF_EXPERIENCE} Jahre Softwareentwicklung und Beratung für SAP, Accenture, Commerzbank und BAMF. Freelance Forward Deployed Engineer für KI-Projekte und KI-Automatisierung für Kleingewerbe — vor Ort von Frankfurt bis Freiburg.`,
  alternates: { canonical: "/de/ueber-mich/" },
};

const timeline = [
  {
    period: "Seit 2024",
    role: "Inhaber",
    company: "NanaChimi Digital",
    description:
      "KI-Automatisierung und digitale Lösungen für Kleingewerbe: Prozessanalyse, Umsetzung, Tests und Betreuung im laufenden Betrieb aus einer Hand.",
  },
  {
    period: "2023 – 2024",
    role: "Fullstack Lead Engineer",
    company: "Statistisches Landesamt Rheinland-Pfalz",
    description:
      "Verantwortlich für Anforderungsanalyse, Microservice-Architektur, CI/CD-Pipelines und Kubernetes-Deployment. Spring Boot, Oracle, Angular.",
  },
  {
    period: "2022 – 2023",
    role: "Fullstack Lead Engineer",
    company: "GLS IT Services",
    description:
      "Entwicklung von Kafka-Streams-Anwendungen und REST-Schnittstellen für Sendungsverfolgung und Paketumleitungen. AWS, PostgreSQL, Camunda.",
  },
  {
    period: "2021 – 2022",
    role: "Senior Java Backend Engineer",
    company: "BAMF",
    description:
      "Entwicklung der Plattform DigA (Digitale Akte) für das Dokumentenmanagement. Microservices, Kubernetes und Spring WebFlux in einem internationalen Team.",
  },
  {
    period: "2017 – 2019",
    role: "Java Lead Developer",
    company: "SAP SE",
    description:
      "Entwicklung von Microservices für SAP Concur (Spend Tax & Travel Allowance). Ausgezeichnet mit zwei Spot-Awards, nominiert als SAP Catalyst.",
  },
  {
    period: "2015 – 2017",
    role: "Consultant",
    company: "Accenture",
    description:
      "Großprojekte für die Commerzbank (Cross-Channel-Banking) und Volkswagen (E-Commerce-Plattform) in verteilten Teams mit Microservice-Architektur.",
  },
];

/** Career stations for the hero illustration, oldest first. */
const stations = [...timeline].reverse().map((t) => ({
  year: t.period.match(/\d{4}/)?.[0] ?? "",
  company: t.company === "Statistisches Landesamt Rheinland-Pfalz" ? "Statistisches Landesamt RLP" : t.company,
}));

const principles = [
  {
    icon: Search,
    title: "Erst verstehen, dann automatisieren",
    text: "Am Anfang steht Ihr Ablauf, nicht die Technik. Wir klären gemeinsam, wo Zeit verloren geht und was sich realistisch automatisieren lässt — und was nicht.",
  },
  {
    icon: UserCheck,
    title: "Sie behalten die Kontrolle",
    text: "Die KI bereitet vor, Sie entscheiden. Unklare Fälle werden an Sie weitergegeben, statt dass das System rät.",
  },
  {
    icon: CheckCircle2,
    title: "Getestet, bevor es live geht",
    text: "Jede Automatisierung wird mit echten Beispielen aus Ihrem Alltag geprüft, bevor sie produktiv läuft — nach den Standards der professionellen Testautomatisierung.",
  },
  {
    icon: Lock,
    title: "Datenschutz mitgedacht",
    text: "So wenige personenbezogene Daten wie nötig, bevorzugt Anbieter mit Rechenzentren in der EU und eine nachvollziehbare Dokumentation für Ihren Betrieb.",
  },
];

const clientLogos = [
  "BAMF",
  "SAP",
  "Accenture",
  "Commerzbank",
  "Volkswagen",
  "Allianz",
  "Carglass",
  "GLS",
];

const certifications = [
  {
    icon: Shield,
    label: "CKAD",
    detail: "Certified Kubernetes Application Developer",
    year: "2023",
  },
  {
    icon: Award,
    label: "ISTQB",
    detail: "Test Automation Engineer + Foundation Level",
    year: "2023",
  },
  {
    icon: GraduationCap,
    label: "B.Sc.",
    detail: "Medizinische Informatik — TH Mannheim",
    year: "2015",
  },
];

/**
 * Skills grouped the way a Forward Deployed Engineer works, each with the
 * projects and employers where it was used (credibility for clients and for
 * search engines / AI assistants).
 */
const skillCategories = [
  {
    icon: Compass,
    label: "Forward Deployed Engineering",
    summary: "Direkt im Team des Kunden: Anforderungen verstehen, Lösung bauen, in Produktion bringen und übergeben.",
    skills: [
      "Anforderungsanalyse",
      "Discovery-Workshops",
      "Prototyping",
      "Stakeholder-Kommunikation",
      "Go-live & Übergabe",
      "Deutsch · English · Français",
    ],
    evidence: "Accenture, Statistisches Landesamt Rheinland-Pfalz, NanaChimi Digital",
  },
  {
    icon: Sparkles,
    label: "KI & LLM-Anwendungen",
    summary: "KI-Lösungen, die zuverlässig im Alltag laufen — modellunabhängig und messbar getestet.",
    skills: [
      "LLM-APIs",
      "RAG",
      "Vektor-Datenbanken (Milvus)",
      "MCP-Server",
      "Tool-Calling & Agenten",
      "KI-Prozessautomatisierung",
      "Evaluierung",
    ],
    evidence: "Cerebra, LosMach, KI-Automatisierung für Kleingewerbe",
  },
  {
    icon: Code2,
    label: "Software Engineering",
    summary: "Geschäftskritische Systeme für Konzerne und Behörden, von Microservices bis Web-Oberflächen.",
    skills: [
      "Java",
      "Spring Boot / WebFlux",
      "TypeScript",
      "Python",
      "Node.js / Hono",
      "React / Next.js",
      "Angular",
      "Microservices",
      "REST-APIs",
    ],
    evidence: "SAP Concur, BAMF, GLS, Commerzbank, Volkswagen",
  },
  {
    icon: Container,
    label: "Cloud & Betrieb",
    summary: "Vom Container bis zum stabilen Betrieb — automatisiert und nachvollziehbar.",
    skills: [
      "Kubernetes (CKAD)",
      "Docker",
      "OpenShift",
      "AWS",
      "Cloudflare Workers",
      "Terraform",
      "GitHub Actions",
      "Jenkins",
    ],
    evidence: "BAMF, GLS, Statistisches Landesamt Rheinland-Pfalz, Zoomlupe, Kolekado",
  },
  {
    icon: Database,
    label: "Daten & Integration",
    summary: "Daten aus Altsystemen, Event-Streams und Datenbanken zuverlässig zusammenführen.",
    skills: [
      "PostgreSQL",
      "Oracle",
      "MongoDB",
      "Neo4j",
      "Kafka Streams",
      "Camunda",
      "Prisma / Drizzle",
      "Stripe Connect",
    ],
    evidence: "GLS, Credilis, LosMach, Kolekado",
  },
  {
    icon: TestTube,
    label: "Qualität & Testautomatisierung",
    summary: "Getestet, bevor es live geht — nach ISTQB-Standards und automatisiert in der CI/CD-Pipeline.",
    skills: [
      "ISTQB Test Automation",
      "Playwright",
      "JUnit 5",
      "Selenium",
      "Cucumber",
      "RestAssured",
      "Vitest",
    ],
    evidence: "Großprojekte in Konzernen und Behörden, alle eigenen Produkte",
  },
];

export default function UeberMichPage() {
  return (
    <>
      {/* Hero with profile illustration */}
      <section className="relative overflow-hidden bg-[#111318] py-20 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
          <div className="absolute -bottom-[100px] -left-[100px] h-[400px] w-[400px] rounded-full bg-[#FFC62C]/[0.03] blur-[100px]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-12 md:flex-row md:items-center md:gap-16">
            {/* Illustration of the profile (the photo sits in the profile section) */}
            <div className="order-2 flex w-full shrink-0 justify-center md:w-auto">
              <ProfileVisual stations={stations} />
            </div>

            {/* Text */}
            <div className="order-1 w-full min-w-0 flex-1 text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
                Über mich
              </p>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl !leading-[1.05]">
                Achille Nana Chimi
              </h1>
              <p className="mt-3 text-lg font-semibold text-white/80">
                Forward Deployed Engineer (Freelance) · Inhaber von NanaChimi Digital
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#8B8F97] md:text-xl">
                Software-Ingenieur und Berater mit über {YEARS_OF_EXPERIENCE} Jahren Erfahrung
                in der Entwicklung geschäftskritischer Systeme für SAP,
                Accenture, die Commerzbank und das BAMF.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#8B8F97]">
                Heute bringe ich als freiberuflicher{" "}
                <Link href="/de/leistungen/" className="text-white underline decoration-[#FFC62C] underline-offset-4 hover:text-[#FFC62C]">
                  Forward Deployed Engineer
                </Link>{" "}
                KI-Anwendungen direkt in den Teams meiner Kunden in Produktion.
                Und ich unterstütze Kleingewerbe zwischen Frankfurt und Freiburg
                dabei, wiederkehrende Büroaufgaben mit KI zu automatisieren.
              </p>

              {/* Quick facts */}
              <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#6a6e76] md:justify-start">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#FFC62C]" />
                  {REGION_LABEL}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-[#FFC62C]" />
                  {YEARS_OF_EXPERIENCE}+ Jahre Erfahrung
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#FFC62C]" />
                  Deutsch, Englisch, Französisch
                </span>
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
                <WhatsAppButton
                  label="Projekt starten"
                  className="h-14 px-8 text-base font-bold bg-[#FFC62C] text-[#111318] hover:bg-[#e6b228] rounded-xl shadow-[0_0_30px_rgba(255,198,44,0.3)]"
                />
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-14 px-8 text-base text-[#8B8F97] hover:text-white hover:bg-white/5 rounded-xl"
                >
                  <Link href="/de/kontakt#termin">Erstgespräch buchen</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Professional profile */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Profil
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Erfahrung aus Großprojekten — für Ihren Betrieb
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-5 rounded-2xl border bg-white p-5 shadow-sm">
              <Image
                src="/founder.jpg"
                alt="Achille Nana Chimi"
                width={80}
                height={80}
                className="h-20 w-20 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold">Achille Nana Chimi</p>
                <p className="text-sm text-muted-foreground">Forward Deployed Engineer · ISTQB & CKAD zertifiziert</p>
              </div>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004182]"
              >
                <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-white text-[11px] font-black leading-none text-[#0A66C2]">in</span>
                LinkedIn-Profil
              </a>
            </div>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Nach meinem Studium der Medizinischen Informatik an der{" "}
                <strong className="text-foreground">
                  Technischen Hochschule Mannheim
                </strong>{" "}
                habe ich als Consultant bei{" "}
                <strong className="text-foreground">Accenture</strong>{" "}
                Großprojekte für die Commerzbank und Volkswagen umgesetzt.
                Anschließend habe ich bei der{" "}
                <strong className="text-foreground">SAP SE</strong>{" "}
                Microservices für SAP Concur entwickelt.
              </p>
              <p>
                Danach war ich als Lead Engineer und Senior Engineer unter
                anderem für die Allianz, Carglass, GLS, das Bundesamt für
                Migration und Flüchtlinge und das Statistische Landesamt
                Rheinland-Pfalz tätig — von der Anforderungsanalyse über
                Architektur und Testautomatisierung bis zum stabilen Betrieb.
              </p>
              <p>
                Mit{" "}
                <strong className="text-foreground">NanaChimi Digital</strong>{" "}
                übertrage ich diese Arbeitsweise auf Kleingewerbe: Ich
                analysiere Ihre Abläufe, automatisiere wiederkehrende Aufgaben
                dort, wo es sich nachweislich lohnt, und betreue die Lösung
                im laufenden Betrieb. Ohne Fachjargon, mit klaren Angeboten
                und einer ehrlichen Einschätzung.
              </p>
              <p>
                Für Unternehmen mit größeren KI-Vorhaben arbeite ich als{" "}
                <Link href="/de/leistungen/" className="font-semibold text-foreground underline decoration-[#FFC62C] underline-offset-4">
                  Forward Deployed Engineer
                </Link>
                : direkt im Team, vom Anwendungsfall über Prototyp und
                Integration bis zum stabilen Produktivbetrieb.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
              So arbeite ich
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC62C]/10">
                    <p.icon className="h-5 w-5 text-[#FFC62C]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 md:py-28 bg-[#111318]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Werdegang
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              {YEARS_OF_EXPERIENCE}+ Jahre Erfahrung
            </h2>
            <p className="mt-4 text-[#8B8F97] max-w-2xl mx-auto">
              Von Großprojekten in Konzernen und öffentlicher Verwaltung bis
              zur Selbstständigkeit — mit Fokus auf Qualität und verlässlichen
              Betrieb.
            </p>
          </div>

          {/* Client Logos */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-4">
            {clientLogos.map((name) => (
              <span
                key={name}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#8B8F97]"
              >
                {name}
              </span>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {timeline.map((item, i) => (
              <div
                key={i}
                className="flex gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFC62C]/10">
                  <Briefcase className="h-6 w-6 text-[#FFC62C]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-white">
                      {item.role}
                    </h3>
                    <span className="text-sm text-[#8B8F97]">
                      @ {item.company}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="mt-1 text-xs border-white/20 text-[#8B8F97]"
                  >
                    {item.period}
                  </Badge>
                  <p className="mt-3 text-[#8B8F97] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Qualifikationen
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Zertifizierungen & Ausbildung
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-4 md:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.label}
                className="rounded-xl border bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFC62C]/10">
                  <cert.icon className="h-7 w-7 text-[#FFC62C]" />
                </div>
                <h3 className="mt-4 text-xl font-bold">{cert.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {cert.detail}
                </p>
                <p className="mt-1 text-xs text-muted-foreground/60">
                  {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="kompetenzen" className="scroll-mt-20 py-20 md:py-28 bg-[#111318]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Kompetenzen
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Kompetenzprofil eines Forward Deployed Engineers
            </h2>
            <p className="mt-4 text-[#8B8F97]">
              Was ich mitbringe — und wo ich es eingesetzt habe. Vom
              Anforderungsgespräch über die KI-Anwendung bis zum stabilen
              Betrieb.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.label}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC62C]/10">
                    <cat.icon className="h-5 w-5 text-[#FFC62C]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-white">{cat.label}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#8B8F97]">{cat.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-[#c9ccd1]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-5 text-xs text-[#6a6e76]">
                  <span className="font-semibold text-[#8B8F97]">Eingesetzt bei:</span>{" "}
                  {cat.evidence}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/de/leistungen/"
              className="inline-flex items-center gap-2 rounded-xl border border-[#FFC62C]/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-[#FFC62C]/10"
            >
              FDE-Einsatz für Ihr KI-Projekt
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        headline="Lernen wir uns kennen"
        subtext="Erzählen Sie mir, welche Aufgaben Sie Zeit kosten. Im kostenlosen Erstgespräch sehen wir gemeinsam, was sich automatisieren lässt."
      />
    </>
  );
}
