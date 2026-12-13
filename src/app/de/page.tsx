import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { UrgencySection } from "@/components/sections/UrgencySection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { RegionTeaser } from "@/components/sections/RegionTeaser";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { FdeTeaser, LatestArticles } from "@/components/sections/FdeTeaser";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  alternates: { canonical: "/de/", languages: { de: "/de/", "x-default": "/de/" } },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <UrgencySection />
      <ServicesPreview />
      <RegionTeaser />
      <PortfolioPreview />
      <FdeTeaser />
      <TrustSignals />
      <LatestArticles />
      <FAQ />
      <CTASection />
    </>
  );
}
