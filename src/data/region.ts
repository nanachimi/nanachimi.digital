export interface RegionCity {
  name: string;
  /** Anchor id on /region */
  id: string;
  intro: string;
  useCases: string[];
}

/**
 * Content per city for the /region hub page. Keep each entry specific to the
 * city (sector mix, typical tasks) — near-identical city texts read as
 * doorway pages to search engines.
 */
export const regionCities: RegionCity[] = [
  {
    name: "Karlsruhe",
    id: "karlsruhe",
    intro:
      "Karlsruhe ist ein starker Standort für Dienstleister, Handwerk und Praxen — viele Betriebe arbeiten bereits digital, verlieren aber trotzdem täglich Zeit mit Routine zwischen Postfach, Kalender und Angebotsprogramm.",
    useCases: [
      "Anfragen aus Website und Postfach automatisch sortieren und beantworten",
      "Angebote aus Stichpunkten und Aufmaß erstellen",
      "Daten zwischen Programmen übertragen, statt sie doppelt zu pflegen",
    ],
  },
  {
    name: "Rastatt",
    id: "rastatt",
    intro:
      "Rund um Rastatt prägen Industrie, Logistik, Zulieferer und Handwerk den Alltag. Hier fallen viele Dokumente an: Lieferscheine, Auftragsbestätigungen, Rechnungen.",
    useCases: [
      "Lieferscheine und Rechnungen automatisch auslesen und zuordnen",
      "Auftragsbestätigungen aus E-Mails erfassen",
      "Statusmeldungen an Kunden automatisch vorbereiten",
    ],
  },
  {
    name: "Ettlingen",
    id: "ettlingen",
    intro:
      "In Ettlingen arbeiten viele kleine Dienstleister, Handwerksbetriebe und Geschäfte mit wenig Personal. Jede Stunde Büroarbeit fehlt dort direkt beim Kunden.",
    useCases: [
      "Terminanfragen und Rückrufe strukturiert aufnehmen",
      "Häufige Kundenfragen automatisch beantworten",
      "Belege für den Steuerberater automatisch ablegen",
    ],
  },
  {
    name: "Baden-Baden",
    id: "baden-baden",
    intro:
      "Baden-Baden lebt von Gästen: Hotels, Gastronomie, Praxen, Wellness und Einzelhandel. Anfragen kommen zu jeder Tageszeit und oft in mehreren Sprachen.",
    useCases: [
      "KI-Assistent für Gästefragen — rund um die Uhr, mehrsprachig",
      "Reservierungs- und Terminanfragen vorsortieren",
      "Bewertungen und Rückmeldungen zusammenfassen",
    ],
  },
  {
    name: "Kehl",
    id: "kehl",
    intro:
      "Kehl liegt direkt an der Grenze zu Straßburg. Viele Betriebe haben Kundschaft aus Deutschland und Frankreich — und beantworten Anfragen in zwei Sprachen.",
    useCases: [
      "Anfragen auf Deutsch und Französisch automatisch vorbereiten",
      "Zweisprachige Antworten auf häufige Fragen",
      "Angebote und Dokumente in beiden Sprachen erstellen",
    ],
  },
];
