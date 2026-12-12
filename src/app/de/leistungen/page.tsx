import type { Metadata } from "next";
import { FdePage } from "@/components/fde/FdePage";
import { fdeContent } from "@/data/fde";
import { PATHS, languageAlternates } from "@/lib/i18n";

const c = fdeContent.de;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.metaDescription,
  keywords: [
    "Forward Deployed Engineer",
    "FDE",
    "KI-Beratung",
    "KI-Integration",
    "AI Integration",
    "KI-Entwicklung",
    "LLM",
    "Qualifizierte elektronische Signatur",
    "SigG",
    "eIDAS",
    "Digitales Postfach",
    "DSGVO",
    "EU AI Act",
  ],
  alternates: { canonical: PATHS.fde.de, languages: languageAlternates(PATHS.fde) },
  openGraph: { title: c.metaTitle, description: c.metaDescription, url: PATHS.fde.de, locale: "de_DE", type: "website", images: [{ url: "/founder.jpg", alt: "Achille Nana Chimi" }] },
};

export default function LeistungenPage() {
  return <FdePage locale="de" />;
}
