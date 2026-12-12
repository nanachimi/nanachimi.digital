/**
 * Project request ("Projektanfrage"): option keys and labels shared by the
 * form (src/components/inquiry) and the Worker (worker/index.ts), so the API
 * only ever stores known values.
 */
/** Same as Locale in src/lib/i18n.ts (kept local so the Worker build has no path aliases). */
type Locale = "de" | "fr" | "en";
type Labels = Record<Locale, string>;

export const INQUIRY_TOPICS = {
  beratung: { de: "Beratung", fr: "Conseil", en: "Consulting" },
  fde: { de: "FDE-Einsatz im Team", fr: "Mission FDE dans l'équipe", en: "FDE engagement in the team" },
  entwicklung: { de: "KI- / LLM-Entwicklung", fr: "Développement IA / LLM", en: "AI / LLM development" },
  integration: { de: "Integration", fr: "Intégration", en: "Integration" },
  qes: { de: "Qualifizierte Signatur", fr: "Signature qualifiée", en: "Qualified signature" },
  postfach: { de: "Digitales Postfach", fr: "Boîte aux lettres numérique", en: "Digital mailbox" },
  dsgvo: { de: "DSGVO", fr: "RGPD", en: "GDPR" },
  "ai-act": { de: "EU AI Act", fr: "AI Act", en: "EU AI Act" },
  kleingewerbe: {
    de: "KI-Automatisierung für meinen Betrieb",
    fr: "Automatisation IA pour une petite entreprise",
    en: "AI automation for a small business",
  },
  sonstiges: { de: "Sonstiges", fr: "Autre", en: "Other" },
} satisfies Record<string, Labels>;

export const INQUIRY_BUDGETS = {
  "lt-5k": { de: "unter 5.000 €", fr: "moins de 5 000 €", en: "under €5,000" },
  "5k-15k": { de: "5.000 – 15.000 €", fr: "5 000 – 15 000 €", en: "€5,000 – €15,000" },
  "15k-50k": { de: "15.000 – 50.000 €", fr: "15 000 – 50 000 €", en: "€15,000 – €50,000" },
  "50k-100k": { de: "50.000 – 100.000 €", fr: "50 000 – 100 000 €", en: "€50,000 – €100,000" },
  "gt-100k": { de: "über 100.000 €", fr: "plus de 100 000 €", en: "over €100,000" },
  open: { de: "Noch offen", fr: "Pas encore défini", en: "Not decided yet" },
} satisfies Record<string, Labels>;

export const INQUIRY_STARTS = {
  asap: { de: "So bald wie möglich", fr: "Dès que possible", en: "As soon as possible" },
  "1-3m": { de: "In 1–3 Monaten", fr: "Dans 1 à 3 mois", en: "In 1–3 months" },
  later: { de: "In mehr als 3 Monaten", fr: "Dans plus de 3 mois", en: "In more than 3 months" },
  open: { de: "Noch offen", fr: "Pas encore défini", en: "Not decided yet" },
} satisfies Record<string, Labels>;

export const INQUIRY_MODELS = {
  project: { de: "Projekt mit festem Umfang", fr: "Projet à périmètre défini", en: "Project with a fixed scope" },
  embedded: {
    de: "Einsatz auf Zeit (Tage pro Woche)",
    fr: "Mission à durée définie (jours par semaine)",
    en: "Time-boxed engagement (days per week)",
  },
  advice: { de: "Beratung / Workshop", fr: "Conseil / atelier", en: "Consulting / workshop" },
  open: { de: "Noch offen", fr: "Pas encore défini", en: "Not decided yet" },
} satisfies Record<string, Labels>;

export const INQUIRY_LOCATIONS = {
  remote: { de: "Remote", fr: "À distance", en: "Remote" },
  onsite: { de: "Vor Ort", fr: "Sur site", en: "On site" },
  hybrid: { de: "Hybrid", fr: "Hybride", en: "Hybrid" },
} satisfies Record<string, Labels>;

export type InquiryTopic = keyof typeof INQUIRY_TOPICS;

export const INQUIRY_LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  phone: 40,
  descriptionMin: 20,
  descriptionMax: 5_000,
  /** Submissions faster than this after the form appeared are treated as bots. */
  minFillMs: 3_000,
} as const;

/** Error codes returned by POST /api/inquiries; the form maps them to texts. */
export type InquiryError =
  | "invalid"
  | "name"
  | "email"
  | "description"
  | "budget"
  | "rate_limited"
  | "server";

export function isKey<T extends object>(map: T, key: unknown): key is keyof T {
  return typeof key === "string" && Object.prototype.hasOwnProperty.call(map, key);
}
