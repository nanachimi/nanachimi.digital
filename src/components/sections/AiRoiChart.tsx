"use client";

import { useEffect, useState } from "react";
import { AI_ROI_CAVEAT, AI_ROI_STUDIES } from "@/data/ai-roi";
import { YEARS_OF_EXPERIENCE } from "@/lib/constants";

const SCALE_MAX = 60; // percent at full bar width
const CAVEAT_REF = AI_ROI_STUDIES.findIndex((s) => s.url === AI_ROI_CAVEAT.url) + 1;

export function AiRoiChart() {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGrown(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <figure
      data-testid="ai-roi-chart"
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-sm"
    >
      <figcaption className="mb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-emerald-400">
          Was KI nachweislich bringt
        </p>
        <p className="mt-1 text-sm text-[#8B8F97]">
          Produktivitätsgewinne in kontrollierten Studien
        </p>
      </figcaption>

      <ol className="space-y-4">
        {AI_ROI_STUDIES.map((s, i) => (
          <li key={s.task}>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-semibold text-white">
                {s.task}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.source}
                  className="ml-1 align-super text-[10px] font-normal text-[#8B8F97] hover:text-[#FFC62C]"
                >
                  [{i + 1}]
                </a>
              </span>
              <span className="text-xs text-[#8B8F97]">
                <span className="text-base font-black text-[#FFC62C]">{s.display}</span>{" "}
                {s.metric}
              </span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]"
              role="img"
              aria-label={`${s.task}: ${s.display} ${s.metric}`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FFC62C] to-emerald-400 motion-safe:transition-[width] motion-safe:duration-1000 motion-safe:ease-out"
                style={{
                  width: grown ? `${(s.value / SCALE_MAX) * 100}%` : "0%",
                  transitionDelay: `${i * 120}ms`,
                }}
              />
            </div>
            <p className="mt-1 text-[11px] text-[#5a5e66]">{s.extra}</p>
          </li>
        ))}
      </ol>

      <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-3">
        <p className="text-xs leading-relaxed text-[#c9ccd1]">
          <span className="font-bold text-red-400">Aber: {AI_ROI_CAVEAT.value}</span>{" "}
          {AI_ROI_CAVEAT.text}
          <a
            href={AI_ROI_CAVEAT.url}
            target="_blank"
            rel="noopener noreferrer"
            title={AI_ROI_CAVEAT.source}
            className="ml-1 align-super text-[10px] text-[#8B8F97] hover:text-[#FFC62C]"
          >
            [{CAVEAT_REF}]
          </a>
          . Darum wird jede Lösung vor dem Start systematisch getestet:{" "}
          <span className="font-semibold text-white">
            ISTQB-zertifiziert und mit über {YEARS_OF_EXPERIENCE} Jahren Erfahrung in geschäftskritischen Systemen
          </span>
          . Wichtige Schritte geben Sie selbst frei.
        </p>
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-[#5a5e66]">
        Quellen:{" "}
        {AI_ROI_STUDIES.map((s, i) => (
          <span key={s.url}>
            [{i + 1}]{" "}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/20 hover:text-[#FFC62C]"
            >
              {s.source}
            </a>
            {i < AI_ROI_STUDIES.length - 1 ? " · " : ""}
          </span>
        ))}
        . Studienergebnisse, keine Garantie für Ihren Betrieb.
      </p>
    </figure>
  );
}
