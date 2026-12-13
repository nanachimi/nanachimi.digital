import { Award, Bot, FlaskConical, Rocket, Shield, GraduationCap, UserCheck, type LucideIcon } from "lucide-react";

// Hero illustration of the founder for /de/ueber-mich/: career stations,
// certifications and the way of working (AI → tests → human review → operation).
// Real data only — the stations come from the page's timeline.

export type Station = { year: string; company: string };

const CREDENTIALS: { icon: LucideIcon; label: string }[] = [
  { icon: Award, label: "ISTQB" },
  { icon: Shield, label: "CKAD" },
  { icon: GraduationCap, label: "B.Sc. Med. Informatik" },
];

const WORKFLOW: { icon: LucideIcon; label: string; review?: boolean }[] = [
  { icon: Bot, label: "KI-Lösung" },
  { icon: FlaskConical, label: "Tests" },
  { icon: UserCheck, label: "Freigabe", review: true },
  { icon: Rocket, label: "Betrieb" },
];

export function ProfileVisual({ stations }: { stations: Station[] }) {
  return (
    <figure
      data-testid="profile-visual"
      className="relative w-full max-w-[400px] rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-sm"
    >
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-[#FFC62C]/20 to-transparent blur-md" />
      <figcaption className="text-xs font-medium uppercase tracking-widest text-[#FFC62C]">Profil auf einen Blick</figcaption>

      {/* Career stations */}
      <ol className="relative mt-5 space-y-2.5">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-white/20 via-[#FFC62C]/50 to-[#FFC62C]"
        />
        {stations.map((s, i) => {
          const last = i === stations.length - 1;
          return (
            <li
              key={s.company}
              className="relative flex items-baseline gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-2"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
            >
              <span
                aria-hidden="true"
                className={`relative top-[1px] h-[11px] w-[11px] shrink-0 rounded-full border-2 ${
                  last ? "border-[#FFC62C] bg-[#FFC62C]" : "border-[#FFC62C]/60 bg-[#111318]"
                }`}
              />
              <span className="w-10 shrink-0 font-mono text-xs text-[#6a6e76]">{s.year}</span>
              <span className={`text-sm ${last ? "font-bold text-white" : "text-[#c9ccd1]"}`}>{s.company}</span>
            </li>
          );
        })}
      </ol>

      {/* Credentials */}
      <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
        {CREDENTIALS.map((c) => (
          <li
            key={c.label}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-white"
          >
            <c.icon className="h-3.5 w-3.5 text-[#FFC62C]" aria-hidden="true" />
            {c.label}
          </li>
        ))}
        <li className="flex items-center rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-white">
          DE · EN · FR
        </li>
      </ul>

      {/* Way of working */}
      <div className="mt-5">
        <p className="text-xs text-[#6a6e76]">So arbeite ich</p>
        <ol className="mt-2 flex flex-wrap items-center gap-1.5">
          {WORKFLOW.map((w, i) => (
            <li key={w.label} className="flex items-center gap-1.5">
              <span
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                  w.review
                    ? "border border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                    : "border border-white/10 text-[#c9ccd1]"
                }`}
              >
                <w.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {w.label}
              </span>
              {i < WORKFLOW.length - 1 && (
                <span aria-hidden="true" className="text-[#6a6e76]">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
