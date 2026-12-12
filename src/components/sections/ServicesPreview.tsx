import Link from "next/link";
import { ArrowRight, Bot, Search, Shield, Workflow } from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = { Search, Workflow, Bot, Shield };

export function ServicesPreview() {
  return (
    <section className="py-24 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
            Leistungen
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl lg:text-5xl">
            Von der Analyse bis zum laufenden Betrieb
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Sie sagen uns, was Zeit kostet. Wir prüfen, was KI zuverlässig
            übernehmen kann, setzen es um und kümmern uns danach weiter.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Workflow;
            return (
              <Link
                key={service.slug}
                href={`/de/leistungen/${service.slug}`}
                className="group flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC62C]/10 text-[#FFC62C]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    Schritt {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-end text-sm">
                  <span className="inline-flex items-center font-semibold text-[#393E46] group-hover:text-[#FFC62C]">
                    Details
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
