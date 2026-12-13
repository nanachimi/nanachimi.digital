import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { REGION_CITIES, SITE_CONFIG, YEARS_OF_EXPERIENCE } from "@/lib/constants";
import { JsonLd, ORG_ID, PERSON_ID, WEBSITE_ID } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: `KI-Beratung, Entwicklung & Integration von Frankfurt bis Freiburg | ${SITE_CONFIG.name}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: SITE_CONFIG.name,
    statusBarStyle: "black-translucent",
  },
  other: {
    "theme-color": "#111318",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — KI-Automatisierung für Kleingewerbe`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — KI-Automatisierung für Kleingewerbe`,
    description: SITE_CONFIG.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}/icon.svg`,
      description: SITE_CONFIG.description,
      founder: { "@id": PERSON_ID },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Frankenthal",
        postalCode: "67227",
        addressCountry: "DE",
      },
      areaServed: REGION_CITIES.map((city) => ({ "@type": "City", name: city })),
      serviceType: [
        "Forward Deployed Engineering",
        "KI-Beratung",
        "KI- und LLM-Entwicklung",
        "KI-Integration",
        "Qualifizierte elektronische Signatur (QES)",
        "Digitales Postfach",
        "DSGVO-konforme KI",
        "Umsetzung des EU AI Act",
        "KI-Automatisierung für Kleingewerbe",
      ],
      knowsAbout: [
        "Künstliche Intelligenz",
        "Large Language Models",
        "Systemintegration",
        "eIDAS",
        "Qualifizierte elektronische Signatur",
        "Digitaler Posteingang",
        "DSGVO",
        "EU AI Act",
        "Prozessautomatisierung",
        "Dokumentenverarbeitung",
      ],
      email: SITE_CONFIG.contactEmail,
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_CONFIG.founder,
      url: `${SITE_CONFIG.url}/de/ueber-mich/`,
      image: `${SITE_CONFIG.url}/founder.jpg`,
      jobTitle: "Forward Deployed Engineer",
      description:
        `Freelance Forward Deployed Engineer und Inhaber von NanaChimi Digital. Über ${YEARS_OF_EXPERIENCE} Jahre Erfahrung mit geschäftskritischen Systemen für SAP, Accenture, die Commerzbank und das BAMF.`,
      worksFor: { "@id": ORG_ID },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Technische Hochschule Mannheim" },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Certified Kubernetes Application Developer (CKAD)",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "The Linux Foundation" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "ISTQB Certified Tester — Test Automation Engineer",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "ISTQB" },
        },
      ],
      knowsAbout: [
        "Forward Deployed Engineering",
        "KI-Beratung",
        "KI-Integration",
        "Künstliche Intelligenz",
        "Large Language Models",
        "Retrieval-Augmented Generation",
        "Model Context Protocol",
        "KI-Agenten",
        "Prozessautomatisierung",
        "Microservices",
        "Kubernetes",
        "Testautomatisierung",
        "Java",
        "TypeScript",
        "Python",
        "Qualifizierte elektronische Signatur",
        "DSGVO",
        "EU AI Act",
      ],
      knowsLanguage: ["de", "en", "fr"],
      sameAs: [SITE_CONFIG.linkedinUrl, "https://github.com/nanachimi"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      publisher: { "@id": ORG_ID },
      inLanguage: ["de", "fr", "en"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={`${spaceGrotesk.className} antialiased`}>
        <JsonLd data={jsonLd} />
        {children}
      </body>
    </html>
  );
}
