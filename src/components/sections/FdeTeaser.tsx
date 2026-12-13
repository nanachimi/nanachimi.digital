import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getArticles } from "@/lib/articles";
import { PATHS } from "@/lib/i18n";

const POINTS = [
  "Direkt in Ihrem Team — remote oder vor Ort",
  "Vom Anwendungsfall über Prototyp und Integration bis zum Betrieb",
  "Deutsch, Englisch und Französisch",
];

/** Second pillar on the home page: freelance Forward Deployed Engineer for larger AI projects. */
export function FdeTeaser() {
  return (
    <section className="bg-[#111318] py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Für Unternehmen &amp; Softwareteams
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Forward Deployed Engineer für Ihr KI-Projekt
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#8B8F97]">
              Ihr KI-Prototyp überzeugt, kommt aber nicht in Produktion? Als
              freiberuflicher Forward Deployed Engineer arbeite ich direkt in
              Ihrem Team und bringe die Lösung in den stabilen Betrieb.
            </p>
          </div>
          <div className="lg:w-[420px]">
            <ul className="space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/90">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC62C]" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={PATHS.fde.de}
              className="mt-8 inline-flex items-center rounded-xl bg-[#FFC62C] px-6 py-3 font-bold text-[#111318] hover:bg-[#e6b228]"
            >
              Mehr zum FDE-Einsatz
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LatestArticles() {
  const articles = getArticles("de").slice(0, 3);
  if (articles.length === 0) return null;
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">Artikel</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">Wissen aus der Praxis</h2>
          </div>
          <Link href={PATHS.articles.de} className="inline-flex items-center font-semibold hover:text-[#b8860b]">
            Alle Artikel
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
