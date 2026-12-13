import type { Metadata } from "next";
import { FdePage } from "@/components/fde/FdePage";
import { fdeContent } from "@/data/fde";
import { OG_LOCALE, PATHS, languageAlternates } from "@/lib/i18n";

const c = fdeContent.en;

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: { canonical: PATHS.fde.en, languages: languageAlternates(PATHS.fde) },
  openGraph: {
    type: "profile",
    locale: OG_LOCALE.en,
    url: PATHS.fde.en,
    title: c.metaTitle,
    description: c.metaDescription,
    images: [{ url: "/founder.jpg", alt: "Achille Nana Chimi" }],
  },
};

export default function Page() {
  return <FdePage locale="en" />;
}
