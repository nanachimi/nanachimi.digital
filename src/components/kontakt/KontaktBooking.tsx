"use client";

import { CalendarDays } from "lucide-react";
import SlotPicker from "@/components/booking/SlotPicker";

export default function KontaktBooking() {
  return (
    <div id="termin" className="scroll-mt-24 rounded-xl border bg-[#111318] p-8 md:p-10">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFC62C]/10">
          <CalendarDays className="h-7 w-7 text-[#FFC62C]" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
          Kostenloses Erstgespräch buchen
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-[#8B8F97]">
          30 Minuten per Video: Wir schauen gemeinsam auf Ihre Abläufe und
          zeigen, welche Aufgaben KI zuverlässig übernehmen kann.
        </p>
      </div>
      <SlotPicker theme="dark" />
    </div>
  );
}
