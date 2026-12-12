import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { regionCities } from "@/data/region";

export function RegionTeaser() {
  return (
    <section className="py-16 md:py-20 bg-[#f8f8f6]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              In Ihrer Nähe
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight md:text-3xl">
              Für Betriebe in Karlsruhe &amp; Mittelbaden
            </h2>
            <p className="mt-3 text-muted-foreground">
              Persönlich, regional und erreichbar — per Video oder auf Wunsch vor Ort.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:max-w-md md:justify-end">
            {regionCities.map((c) => (
              <Link
                key={c.id}
                href={`/de/region#${c.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-2 text-sm font-medium hover:border-[#FFC62C]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FFC62C]" />
                {c.name}
              </Link>
            ))}
            <Link
              href="/de/region"
              className="inline-flex items-center px-2 py-2 text-sm font-semibold hover:text-[#FFC62C]"
            >
              Mehr zur Region
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
