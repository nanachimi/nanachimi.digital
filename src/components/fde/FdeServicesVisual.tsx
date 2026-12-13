import { Bot, FlaskConical, Rocket, Search, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import type { Locale } from "@/lib/i18n";

// Hero illustration of the FDE services: the six "Was ich als FDE übernehme"
// steps as one pipeline, with evaluation & tests (human review) highlighted.

const ICONS: LucideIcon[] = [Search, FlaskConical, Bot, Workflow, ShieldCheck, Rocket];
const REVIEW_STEP = 4; // "Evaluierung & Tests"

const T: Record<Locale, { label: string; from: string; to: string; review: string }> = {
  de: { label: "Vom Anwendungsfall bis zum Betrieb", from: "Anwendungsfall", to: "Produktion", review: "Menschliche Freigabe" },
  fr: { label: "Du cas d'usage à la production", from: "Cas d'usage", to: "Production", review: "Validation humaine" },
  en: { label: "From use case to production", from: "Use case", to: "Production", review: "Human review" },
};

export function FdeServicesVisual({ locale, steps }: { locale: Locale; steps: { title: string }[] }) {
  const t = T[locale];
  return (
    <figure
      data-testid="fde-services-visual"
      className="relative w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-sm md:w-[380px]"
    >
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-[#FFC62C]/20 to-transparent blur-md" />
      <figcaption className="mb-5 text-xs font-medium uppercase tracking-widest text-emerald-400">{t.label}</figcaption>

      <ol className="relative space-y-3">
        {/* connecting line */}
        <span
          aria-hidden="true"
          className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-[#FFC62C] via-[#FFC62C]/40 to-emerald-400"
        />
        {steps.slice(0, ICONS.length).map((s, i) => {
          const Icon = ICONS[i];
          const review = i === REVIEW_STEP;
          return (
            <li
              key={s.title}
              className="relative flex items-center gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-2"
              style={{ animationDelay: `${i * 120}ms`, animationFillMode: "both" }}
            >
              <span
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  review
                    ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-400"
                    : "border-white/10 bg-[#1a1d24] text-[#FFC62C]"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div
                className={`flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border px-3 py-2.5 ${
                  review ? "border-emerald-400/30 bg-emerald-400/[0.06]" : "border-white/[0.08] bg-white/[0.03]"
                }`}
              >
                <span className="text-sm font-semibold text-white">
                  <span className="mr-2 text-xs font-black text-[#FFC62C]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </span>
                {review && (
                  <span className="shrink-0 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                    {t.review}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex items-center justify-between text-[11px] font-medium text-[#6a6e76]">
        <span>{t.from}</span>
        <span aria-hidden="true" className="mx-3 h-px flex-1 bg-gradient-to-r from-[#FFC62C]/50 to-emerald-400/50" />
        <span className="text-emerald-400">{t.to}</span>
      </div>
    </figure>
  );
}
