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
    name: "Frankfurt am Main",
    id: "frankfurt",
    intro:
      "Frankfurt ist Finanz-, Messe- und Beratungsstandort. Banken, Versicherungen, Kanzleien und Dienstleister arbeiten mit vielen Dokumenten, strengen Vorgaben und hohen Anforderungen an Datenschutz und Nachvollziehbarkeit.",
    useCases: [
      "Dokumente und Verträge mit KI auswerten — mit menschlicher Freigabe",
      "Qualifizierte elektronische Signatur und digitales Postfach in Abläufe einbinden",
      "KI-Anwendungen DSGVO-konform und mit Blick auf den EU AI Act betreiben",
    ],
  },
  {
    name: "Mannheim",
    id: "mannheim",
    intro:
      "Mannheim ist das Zentrum der Metropolregion Rhein-Neckar: Industrie, Handel, Logistik rund um einen der großen Binnenhäfen Europas und eine starke Hochschullandschaft. Viele Abläufe hängen an Dokumenten, die zwischen Partnern hin- und hergehen.",
    useCases: [
      "Fracht-, Liefer- und Zolldokumente automatisch auslesen und zuordnen",
      "KI an ERP- und Logistiksysteme anbinden",
      "Kunden- und Händleranfragen vorsortieren und Antworten vorbereiten",
    ],
  },
  {
    name: "Stuttgart",
    id: "stuttgart",
    intro:
      "Rund um Stuttgart prägen Fahrzeug- und Maschinenbau, ihre Zulieferer und ein starker Mittelstand die Wirtschaft. Viele Abläufe laufen über ERP-Systeme wie SAP, technische Dokumentation und Lieferantenkommunikation.",
    useCases: [
      "KI an SAP und bestehende Systeme anbinden",
      "Technische Dokumentation durchsuchbar machen und Fragen dazu beantworten",
      "Bestellungen, Lieferscheine und Rückfragen von Lieferanten automatisch erfassen",
    ],
  },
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
  {
    name: "Freiburg im Breisgau",
    id: "freiburg",
    intro:
      "Freiburg ist Hochschul- und Gesundheitsstandort im Dreiländereck mit Frankreich und der Schweiz. Praxen, Forschung, Tourismus und Handwerk haben oft Kundschaft in mehreren Sprachen.",
    useCases: [
      "Terminanfragen und Patientenfragen strukturiert vorbereiten — datenschutzkonform",
      "Mehrsprachige Anfragen auf Deutsch, Französisch und Englisch beantworten",
      "Wissen aus Dokumenten und Richtlinien per KI-Suche zugänglich machen",
    ],
  },
];
