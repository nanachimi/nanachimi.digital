import { SITE_CONFIG } from "@/lib/constants";

/** Stable identifiers so every JSON-LD block points to the same entities. */
export const ORG_ID = `${SITE_CONFIG.url}/#organization`;
export const PERSON_ID = `${SITE_CONFIG.url}/#person`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export function absoluteUrl(path: string): string {
  return `${SITE_CONFIG.url}${path}`;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Renders one or more JSON-LD objects. `<` is escaped so content can't close the tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
