"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import {
  INQUIRY_BUDGETS,
  INQUIRY_LIMITS,
  INQUIRY_LOCATIONS,
  INQUIRY_MODELS,
  INQUIRY_STARTS,
  INQUIRY_TOPICS,
  type InquiryError,
  type InquiryTopic,
} from "@/lib/inquiry";
import type { Locale } from "@/lib/i18n";

const T = {
  de: {
    topics: "Worum geht es?",
    topicsHint: "Mehrfachauswahl möglich",
    description: "Ihr Vorhaben *",
    descriptionPlaceholder:
      "Ziel, Ausgangslage, beteiligte Systeme, gewünschtes Ergebnis — so konkret wie möglich.",
    budget: "Budget *",
    start: "Gewünschter Start",
    model: "Einsatzmodell",
    location: "Einsatzort",
    choose: "Bitte wählen",
    name: "Name *",
    email: "E-Mail *",
    company: "Unternehmen",
    phone: "Telefon",
    optional: "(optional)",
    submit: "Projektanfrage senden",
    sending: "Wird gesendet …",
    privacy: "Ihre Angaben nutzen wir nur zur Bearbeitung Ihrer Anfrage und löschen sie nach 90 Tagen, sofern kein Auftrag entsteht. Details in der",
    privacyLink: "Datenschutzerklärung",
    successTitle: "Danke — Ihre Anfrage ist angekommen.",
    successText: (email: string) =>
      `Sie erhalten in der Regel innerhalb eines Werktags eine Antwort an ${email}.`,
    errors: {
      invalid: "Die Anfrage konnte nicht verarbeitet werden. Bitte versuchen Sie es erneut.",
      name: "Bitte geben Sie Ihren Namen an.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
      description: `Bitte beschreiben Sie Ihr Vorhaben in mindestens ${INQUIRY_LIMITS.descriptionMin} Zeichen.`,
      budget: "Bitte wählen Sie einen Budgetrahmen.",
      rate_limited: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.",
      server: "Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie eine E-Mail.",
    } satisfies Record<InquiryError, string>,
  },
  fr: {
    topics: "De quoi s'agit-il ?",
    topicsHint: "Plusieurs choix possibles",
    description: "Votre projet *",
    descriptionPlaceholder:
      "Objectif, contexte, systèmes concernés, résultat attendu — le plus concrètement possible.",
    budget: "Budget *",
    start: "Démarrage souhaité",
    model: "Mode d'intervention",
    location: "Lieu",
    choose: "Choisir",
    name: "Nom *",
    email: "E-mail *",
    company: "Entreprise",
    phone: "Téléphone",
    optional: "(facultatif)",
    submit: "Envoyer la demande",
    sending: "Envoi en cours …",
    privacy: "Vos données servent uniquement à traiter votre demande et sont supprimées après 90 jours si aucune mission n'en découle. Détails dans la",
    privacyLink: "politique de confidentialité (en allemand)",
    successTitle: "Merci — votre demande est bien arrivée.",
    successText: (email: string) =>
      `Vous recevrez généralement une réponse sous un jour ouvré à l'adresse ${email}.`,
    errors: {
      invalid: "La demande n'a pas pu être traitée. Veuillez réessayer.",
      name: "Veuillez indiquer votre nom.",
      email: "Veuillez indiquer une adresse e-mail valide.",
      description: `Veuillez décrire votre projet en au moins ${INQUIRY_LIMITS.descriptionMin} caractères.`,
      budget: "Veuillez choisir une fourchette de budget.",
      rate_limited: "Trop de demandes. Veuillez réessayer plus tard.",
      server: "L'envoi a échoué. Veuillez réessayer ou écrire un e-mail.",
    } satisfies Record<InquiryError, string>,
  },
  en: {
    topics: "What is it about?",
    topicsHint: "Select all that apply",
    description: "Your project *",
    descriptionPlaceholder:
      "Goal, starting point, systems involved, expected outcome — as concrete as possible.",
    budget: "Budget *",
    start: "Desired start",
    model: "Engagement model",
    location: "Location",
    choose: "Please choose",
    name: "Name *",
    email: "Email *",
    company: "Company",
    phone: "Phone",
    optional: "(optional)",
    submit: "Send project request",
    sending: "Sending …",
    privacy: "Your details are used only to handle your request and are deleted after 90 days unless an engagement follows. Details in the",
    privacyLink: "privacy policy (in German)",
    successTitle: "Thank you — your request has arrived.",
    successText: (email: string) => `You'll usually get an answer within one business day at ${email}.`,
    errors: {
      invalid: "The request could not be processed. Please try again.",
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      description: `Please describe your project in at least ${INQUIRY_LIMITS.descriptionMin} characters.`,
      budget: "Please choose a budget range.",
      rate_limited: "Too many requests. Please try again later.",
      server: "Sending failed. Please try again or send an email.",
    } satisfies Record<InquiryError, string>,
  },
} as const;

const input =
  "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#FFC62C] focus:ring-2 focus:ring-[#FFC62C]/30";
const labelCls = "mb-1.5 block text-sm font-medium";

function Select({
  id,
  label,
  options,
  value,
  onChange,
  locale,
  placeholder,
  optional,
  required,
}: {
  id: string;
  label: string;
  options: Record<string, Record<Locale, string>>;
  value: string;
  onChange: (v: string) => void;
  locale: Locale;
  placeholder: string;
  optional?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} {optional && <span className="font-normal text-muted-foreground">{optional}</span>}
      </label>
      <select id={id} value={value} required={required} onChange={(e) => onChange(e.target.value)} className={input}>
        <option value="">{placeholder}</option>
        {Object.entries(options).map(([key, labels]) => (
          <option key={key} value={key}>
            {labels[locale]}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Project request without a meeting: scope, budget and contact details → POST /api/inquiries. */
export function ProjectInquiryForm({ locale = "de", topics }: { locale?: Locale; topics?: InquiryTopic[] }) {
  const t = T[locale];
  const shownAt = useRef(0);
  const [selected, setSelected] = useState<InquiryTopic[]>([]);
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [start, setStart] = useState("");
  const [model, setModel] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const topicKeys = topics ?? (Object.keys(INQUIRY_TOPICS) as InquiryTopic[]);

  function toggle(topic: InquiryTopic) {
    setSelected((s) => (s.includes(topic) ? s.filter((x) => x !== topic) : [...s, topic]));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const local: InquiryError | null =
      name.trim().length < 2
        ? "name"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
          ? "email"
          : description.trim().length < INQUIRY_LIMITS.descriptionMin
            ? "description"
            : !budget
              ? "budget"
              : null;
    if (local) {
      setError(t.errors[local]);
      return;
    }
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          locale,
          topics: selected,
          description,
          budget,
          start: start || undefined,
          model: model || undefined,
          location: location || undefined,
          name,
          email,
          company,
          phone,
          website,
          elapsedMs: Date.now() - shownAt.current,
        }),
      });
      if (res.ok) {
        setState("sent");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: InquiryError };
      setError(t.errors[data.error && data.error in t.errors ? data.error : "server"]);
    } catch {
      setError(t.errors.server);
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div role="status" className="py-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">{t.successTitle}</h3>
        <p className="mt-2 text-muted-foreground">{t.successText(email.trim())}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6" aria-label={t.submit}>
      <fieldset>
        <legend className="text-sm font-medium">
          {t.topics} <span className="font-normal text-muted-foreground">({t.topicsHint})</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topicKeys.map((key) => {
            const on = selected.includes(key);
            return (
              <label
                key={key}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#FFC62C] ${
                  on ? "border-[#FFC62C] bg-[#FFC62C]/15 font-semibold" : "bg-white hover:border-[#FFC62C]/60"
                }`}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(key)} />
                {INQUIRY_TOPICS[key][locale]}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-description" className={labelCls}>
          {t.description}
        </label>
        <textarea
          id="inquiry-description"
          required
          rows={6}
          maxLength={INQUIRY_LIMITS.descriptionMax}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.descriptionPlaceholder}
          className={input}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select id="inquiry-budget" label={t.budget} options={INQUIRY_BUDGETS} value={budget} onChange={setBudget} locale={locale} placeholder={t.choose} required />
        <Select id="inquiry-start" label={t.start} optional={t.optional} options={INQUIRY_STARTS} value={start} onChange={setStart} locale={locale} placeholder={t.choose} />
        <Select id="inquiry-model" label={t.model} optional={t.optional} options={INQUIRY_MODELS} value={model} onChange={setModel} locale={locale} placeholder={t.choose} />
        <Select id="inquiry-location" label={t.location} optional={t.optional} options={INQUIRY_LOCATIONS} value={location} onChange={setLocation} locale={locale} placeholder={t.choose} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={labelCls}>{t.name}</label>
          <input id="inquiry-name" required autoComplete="name" maxLength={INQUIRY_LIMITS.name} value={name} onChange={(e) => setName(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="inquiry-email" className={labelCls}>{t.email}</label>
          <input id="inquiry-email" type="email" required autoComplete="email" maxLength={INQUIRY_LIMITS.email} value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="inquiry-company" className={labelCls}>
            {t.company} <span className="font-normal text-muted-foreground">{t.optional}</span>
          </label>
          <input id="inquiry-company" autoComplete="organization" maxLength={INQUIRY_LIMITS.company} value={company} onChange={(e) => setCompany(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="inquiry-phone" className={labelCls}>
            {t.phone} <span className="font-normal text-muted-foreground">{t.optional}</span>
          </label>
          <input id="inquiry-phone" type="tel" autoComplete="tel" maxLength={INQUIRY_LIMITS.phone} value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
        </div>
      </div>

      {/* Honeypot — hidden from people, filled by bots */}
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="inquiry-website">Website</label>
        <input id="inquiry-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#FFC62C] px-8 font-bold text-[#111318] transition-colors hover:bg-[#e6b228] disabled:opacity-60"
        >
          <Send className="mr-2 h-4 w-4" aria-hidden="true" />
          {state === "sending" ? t.sending : t.submit}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t.privacy}{" "}
          <Link href="/de/datenschutz/" className="underline underline-offset-2">
            {t.privacyLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
