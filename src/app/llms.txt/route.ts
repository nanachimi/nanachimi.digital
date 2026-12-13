import { getArticles } from "@/lib/articles";
import { fdeContent } from "@/data/fde";
import { services } from "@/data/services";
import { SITE_CONFIG, YEARS_OF_EXPERIENCE } from "@/lib/constants";
import { LOCALES, PATHS, articlePath } from "@/lib/i18n";

export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): a plain-language map of the site for AI assistants. */
export function GET() {
  const base = SITE_CONFIG.url;
  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.founder} is a freelance Forward Deployed Engineer (FDE) who ships AI applications to production inside client teams, and the founder of ${SITE_CONFIG.name}, which offers AI process automation for small businesses (Kleingewerbe). On site from Frankfurt to Freiburg (Mannheim, Stuttgart, Karlsruhe, Baden-Baden, Kehl), remote everywhere. More than ${YEARS_OF_EXPERIENCE} years of experience building business-critical systems for SAP, Accenture, Commerzbank and the German Federal Office for Migration and Refugees (BAMF). CKAD and ISTQB certified. Works in German, English and French.`,
    "",
    "## Services: AI consulting, Forward Deployed Engineer (freelance), development & integration",
    "",
    `Service areas: ${fdeContent.en.areas.items.map((a) => a.title).join("; ")}. No prices are published; project requests with budget and scope go through the form on the services page (#projekt).`,
    "",
    ...LOCALES.map((l) => `- [${fdeContent[l].metaTitle}](${base}${PATHS.fde[l]}): ${fdeContent[l].metaDescription}`),
    "",
    "## AI automation for small businesses (German)",
    "",
    ...services.map((s) => `- [${s.title}](${base}/de/leistungen/${s.slug}/): ${s.shortDescription}`),
    `- [Region](${base}/de/region/): on site from Frankfurt to Freiburg: Frankfurt am Main, Mannheim, Stuttgart, Karlsruhe, Ettlingen, Rastatt, Baden-Baden, Kehl, Freiburg im Breisgau; remote everywhere`,
    `- [Über mich](${base}/de/ueber-mich/): profile, career, certifications and skills`,
    `- [Portfolio](${base}/de/portfolio/): own products and client projects`,
    `- [Kontakt](${base}/de/kontakt/): book a 30-minute call or send a project request with budget`,
    "",
    "## Articles",
    "",
  ];
  for (const l of LOCALES) {
    for (const a of getArticles(l)) {
      lines.push(`- [${a.title}](${base}${articlePath(l, a.slug)}) (${l}, ${a.date}): ${a.description}`);
    }
  }
  lines.push("", "## Feeds", "", ...LOCALES.map((l) => `- ${base}${PATHS.articles[l]}feed.xml (${l})`), "");

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
