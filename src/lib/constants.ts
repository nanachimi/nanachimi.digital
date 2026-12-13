export const SITE_CONFIG = {
  name: "NanaChimi Digital",
  url: "https://nanachimi.digital",
  description:
    "KI-Beratung, Entwicklung und Integration zwischen Frankfurt und Freiburg — über Mannheim, Stuttgart, Karlsruhe, Baden-Baden und Kehl. Weniger Routinearbeit, mehr Zeit für Ihre Kunden — von der Analyse bis zum laufenden Betrieb.",
  contactEmail: "info@nanachimi.digital",
  founder: "Achille Nana Chimi",
  linkedinUrl: "https://www.linkedin.com/in/nanachimi/",
  location: "67227 Frankenthal, Deutschland",
  /** Full postal address for Impressum (§ 5 DDG requires a street address). */
  // TODO(owner): replace the placeholder street — launch-readiness test fails until then.
  address: {
    street: "[Straße und Hausnummer]",
    postalCode: "67227",
    city: "Frankenthal (Pfalz)",
    country: "Deutschland",
  },
  /**
   * WhatsApp number in international format, digits only (no +, no spaces),
   * e.g. "4917612345678". Used for all "Projekt starten" CTAs.
   * TODO(owner): set the real number — the e2e test fails while this is a placeholder.
   */
  whatsappNumber: "49XXXXXXXXXXX",
} as const;

/** First year of professional experience (B.Sc. and Accenture, 2015). */
export const CAREER_START_YEAR = 2015;

/**
 * Years of experience = year of the build − 2015. The site is static, so the
 * number changes with the first deployment of each new year.
 */
export const YEARS_OF_EXPERIENCE =
  Number(process.env.BUILD_YEAR ?? new Date().getFullYear()) - CAREER_START_YEAR;

/** Cities served — used in copy, the /region page and structured data. */
export const REGION_CITIES = [
  "Frankfurt am Main",
  "Mannheim",
  "Stuttgart",
  "Karlsruhe",
  "Ettlingen",
  "Rastatt",
  "Baden-Baden",
  "Kehl",
  "Freiburg im Breisgau",
] as const;

/** On-site area (widened 2026-12-12): Frankfurt to Freiburg via Mannheim, Stuttgart, Karlsruhe, Baden-Baden, Kehl. */
export const REGION_LABEL = "Frankfurt bis Freiburg";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hallo, ich möchte Abläufe in meinem Betrieb mit KI vereinfachen. Können wir kurz sprechen?";

export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "Leistungen", href: "/de/leistungen" },
  { label: "Referenzen", href: "/de/portfolio" },
  { label: "Artikel", href: "/de/artikel" },
  { label: "Über mich", href: "/de/ueber-mich" },
  { label: "Kontakt", href: "/de/kontakt" },
] as const;

export const FOOTER_SECTIONS = [
  {
    title: "Leistungen",
    links: [
      { label: "Forward Deployed Engineer", href: "/de/leistungen/#fde" },
      { label: "KI-Beratung & Entwicklung", href: "/de/leistungen/#beratung" },
      { label: "Integration & LLM", href: "/de/leistungen/#integration" },
      { label: "QES & Digitales Postfach", href: "/de/leistungen/#qes" },
      { label: "DSGVO & AI Act", href: "/de/leistungen/#dsgvo" },
      { label: "KI für Kleingewerbe", href: "/de/leistungen/#kleingewerbe" },
      { label: "Projekt anfragen", href: "/de/leistungen/#projekt" },
    ],
  },
  {
    title: "Unternehmen",
    links: [
      { label: "Region", href: "/de/region" },
      { label: "Referenzen", href: "/de/portfolio" },
      { label: "Über mich", href: "/de/ueber-mich" },
      { label: "Kontakt", href: "/de/kontakt" },
    ],
  },
  {
    title: "Profil & Wissen",
    links: [
      { label: "Artikel", href: "/de/artikel" },
      { label: "FDE — English", href: "/en/forward-deployed-engineer" },
      { label: "FDE — Français", href: "/fr/forward-deployed-engineer" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { label: "Impressum", href: "/de/impressum" },
      { label: "Datenschutz", href: "/de/datenschutz" },
      { label: "AGB", href: "/de/agb" },
    ],
  },
] as const;

export const TRUST_SIGNALS = [
  { label: "Ex-Accenture", description: "Consultant" },
  { label: "Ex-SAP", description: "Engineer" },
  { label: "ISTQB", description: "Foundation + Automation" },
  { label: "CKAD", description: "Kubernetes zertifiziert" },
  { label: "MBA", description: "FOM (laufend)" },
  { label: `${YEARS_OF_EXPERIENCE}+ Jahre`, description: "Verteilte Systeme" },
] as const;
