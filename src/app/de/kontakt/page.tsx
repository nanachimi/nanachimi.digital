import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import KontaktBooking from "@/components/kontakt/KontaktBooking";
import { ProjectInquiryForm } from "@/components/inquiry/ProjectInquiryForm";
import RevealContact from "@/components/kontakt/RevealContact";
import { WhatsAppButton } from "@/components/cta/WhatsAppButton";
import { REGION_CITIES, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontakt — Projekt anfragen, Termin buchen oder per WhatsApp schreiben",
  description:
    "Projektanfrage mit Budget und Zeitrahmen senden, ein kostenloses Erstgespräch buchen oder per WhatsApp schreiben — für Unternehmen, Behörden und Kleingewerbe.",
  alternates: { canonical: "/de/kontakt/" },
};

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#111318] py-20 md:py-24">
        <div className="absolute inset-0">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[#FFC62C]/[0.06] blur-[120px]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC62C]">
              Kontakt
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl !leading-[1.05]">
              Lassen Sie uns
              <br />
              <span className="text-[#FFC62C]">sprechen.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#8B8F97] md:text-xl">
              Buchen Sie einen Termin, schreiben Sie per WhatsApp — oder schicken
              Sie uns Ihr Projekt direkt mit Budget und Zeitrahmen, ganz ohne Termin.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Per WhatsApp schreiben"
                className="h-14 px-8 text-base font-bold bg-[#FFC62C] text-[#111318] hover:bg-[#e6b228] rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="projekt" className="scroll-mt-16 bg-[#f8f8f6] py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-5xl rounded-2xl border bg-white p-6 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">Projekt anfragen — ohne Termin</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Beschreiben Sie Ihr Vorhaben, Ihr Budget und Ihren Zeitrahmen. Sie
              erhalten in der Regel innerhalb eines Werktags eine Antwort.
            </p>
            <div className="mt-8">
              <ProjectInquiryForm locale="de" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-[1fr_340px]">
            <div>
              <KontaktBooking />
            </div>

            <aside className="space-y-8">
              <div>
                <h2 className="text-xl font-bold">Kontaktdaten</h2>
                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC62C]/10">
                      <MessageCircle className="h-4 w-4 text-[#FFC62C]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                      <p className="text-sm font-medium">Schnellster Weg — Antwort meist am selben Tag</p>
                    </div>
                  </div>

                  <RevealContact
                    type="email"
                    encoded={Buffer.from(SITE_CONFIG.contactEmail).toString("base64")}
                    label="E-Mail"
                  />

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC62C]/10">
                      <MapPin className="h-4 w-4 text-[#FFC62C]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">Einsatzgebiet</p>
                      <p className="text-sm font-medium">{REGION_CITIES.join(", ")} und Umgebung</p>
                      <p className="mt-1 text-xs text-muted-foreground">Sitz: {SITE_CONFIG.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC62C]/10">
                      <Clock className="h-4 w-4 text-[#FFC62C]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">Antwortzeit</p>
                      <p className="text-sm font-medium">Innerhalb von 24 Stunden (werktags)</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
