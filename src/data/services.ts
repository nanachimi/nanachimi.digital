import { Service } from "@/lib/types";

export const services: Service[] = [
  {
    slug: "erstgespraech",
    title: "Kostenloses Erstgespräch",
    seoTitle: "Kostenloses Erstgespräch zu KI im Kleingewerbe — Karlsruhe & Mittelbaden",
    shortDescription:
      "In 30 Minuten schauen wir gemeinsam auf Ihren Alltag: Wo geht jede Woche Zeit verloren — und was davon kann KI zuverlässig übernehmen? Sie bekommen eine ehrliche Einschätzung, auch wenn die Antwort „noch nicht“ lautet.",
    icon: "Search",
    idealFor:
      "Inhaber von Kleingewerbe, Handwerksbetrieben, Praxen und Büros, die wissen wollen, was KI konkret bringt — ohne Fachbegriffe und ohne Verkaufsdruck.",
    features: [
      "30 Minuten persönlich — per Video oder auf Wunsch vor Ort",
      "Wir gehen Ihre wiederkehrenden Aufgaben gemeinsam durch",
      "Sie erfahren, welche Aufgaben sich lohnen — und welche nicht",
      "Grobe Einschätzung von Aufwand, Kosten und Zeitersparnis",
      "Konkrete nächste Schritte, auch wenn Sie selbst umsetzen",
      "Kostenlos und unverbindlich",
    ],
    process: [
      {
        step: 1,
        title: "Termin wählen",
        description:
          "Online einen freien Termin buchen oder kurz per WhatsApp schreiben.",
      },
      {
        step: 2,
        title: "Gespräch über Ihren Alltag",
        description:
          "Sie erzählen, welche Aufgaben Sie Zeit kosten. Wir fragen nach, wie oft sie anfallen und welche Programme Sie nutzen.",
      },
      {
        step: 3,
        title: "Ihre Einschätzung",
        description:
          "Sie erhalten eine kurze schriftliche Zusammenfassung: Was sich lohnt, was es ungefähr kostet und wie viel Zeit Sie sparen.",
      },
    ],
    targetGroups: [
      "Inhaber mit zu wenig Zeit für Büroarbeit",
      "Betriebe mit vielen ähnlichen Kundenanfragen",
      "Alle, die KI nutzen wollen, aber nicht wissen, wo anfangen",
      "Teams, die Abläufe vereinfachen möchten",
    ],
    examples: [
      {
        title: "Handwerksbetrieb",
        description:
          "Angebote entstehen abends am Küchentisch. Ziel: Angebotsentwurf aus Aufmaß und Stichpunkten in wenigen Minuten.",
      },
      {
        title: "Praxis oder Studio",
        description:
          "Das Telefon klingelt ständig wegen Terminen und Öffnungszeiten. Ziel: Standardfragen beantworten sich von selbst.",
      },
      {
        title: "Büro oder Agentur",
        description:
          "Belege werden von Hand abgetippt und abgelegt. Ziel: Belege landen automatisch erfasst im richtigen Ordner.",
      },
    ],
  },
  {
    slug: "ki-automatisierung",
    title: "KI-Automatisierung für Ihre Abläufe",
    seoTitle: "KI-Automatisierung für Kleingewerbe — Angebote, E-Mails, Belege",
    shortDescription:
      "Angebote, E-Mails, Belege, Terminabsprachen: Wir automatisieren die Aufgaben, die Sie jede Woche Stunden kosten — passend zu den Programmen, die Sie schon nutzen.",
    icon: "Workflow",
    idealFor:
      "Kleingewerbe mit Aufgaben, die sich ständig wiederholen und heute von Hand erledigt werden: Anfragen beantworten, Angebote schreiben, Belege erfassen, Daten von einem Programm ins andere übertragen.",
    features: [
      "E-Mails und Anfragen automatisch sortieren, Antwortentwürfe vorbereiten",
      "Angebote aus wenigen Stichpunkten erstellen",
      "Belege und Rechnungen automatisch erfassen und ablegen",
      "Daten zwischen Ihren Programmen übertragen — ohne Abtippen",
      "Sie behalten die Kontrolle: Wichtige Schritte geben Sie frei",
      "Einweisung für Sie und Ihr Team inklusive",
    ],
    process: [
      {
        step: 1,
        title: "Aufgabe verstehen",
        description:
          "Wir schauen uns die Aufgabe mit echten Beispielen an: Wie oft fällt sie an, wer erledigt sie, welche Programme sind beteiligt?",
      },
      {
        step: 2,
        title: "Klares Angebot",
        description:
          "Sie erhalten ein klares Angebot mit Umfang und erwarteter Zeitersparnis. Keine Überraschungen.",
      },
      {
        step: 3,
        title: "Umsetzung und Test",
        description:
          "Wir richten die Automatisierung ein und testen sie mit Ihren echten Fällen, bis die Ergebnisse stimmen.",
      },
      {
        step: 4,
        title: "Start und Einweisung",
        description:
          "Sie und Ihr Team werden eingewiesen. Danach kümmern wir uns auf Wunsch weiter um den Betrieb.",
      },
    ],
    targetGroups: [
      "Betriebe mit vielen Angeboten oder Anfragen pro Woche",
      "Inhaber, die abends noch Büroarbeit erledigen",
      "Teams, die Daten doppelt pflegen",
      "Alle, die Routine abgeben wollen, ohne die Kontrolle zu verlieren",
    ],
    examples: [
      {
        title: "Anfragen per E-Mail",
        description:
          "Eingehende Anfragen werden nach Art sortiert, wichtige Angaben herausgezogen und eine Antwort vorbereitet — Sie prüfen und senden.",
      },
      {
        title: "Angebote",
        description:
          "Aus Stichpunkten, Fotos oder einem Aufmaß entsteht ein vollständiger Angebotsentwurf in Ihrer Vorlage.",
      },
      {
        title: "Belege",
        description:
          "Rechnungen aus dem Postfach werden erkannt, ausgelesen und für die Buchhaltung oder den Steuerberater abgelegt.",
      },
    ],
  },
  {
    slug: "ki-assistent",
    title: "KI-Assistent für Kundenanfragen",
    seoTitle: "KI-Assistent für Kundenanfragen — rund um die Uhr erreichbar",
    shortDescription:
      "Ein digitaler Assistent beantwortet häufige Fragen Ihrer Kunden — rund um die Uhr, mit Ihrem Wissen und in Ihrem Ton. Was er nicht sicher beantworten kann, gibt er an Sie weiter.",
    icon: "Bot",
    idealFor:
      "Betriebe, bei denen Telefon und Postfach immer wieder mit denselben Fragen belegt sind: Öffnungszeiten, Preise, Abläufe, Terminwünsche.",
    features: [
      "Beantwortet Fragen zu Leistungen, Preisen, Öffnungszeiten und Abläufen",
      "Nutzt Ihre Unterlagen: Preislisten, FAQ, Leistungsbeschreibungen",
      "Nimmt Anfragen und Terminwünsche strukturiert auf",
      "Gibt unklare Fälle an Sie weiter, statt etwas zu erfinden",
      "Auf Ihrer Website, auf Wunsch auch per WhatsApp",
      "Datenschutz von Anfang an mitgedacht (DSGVO)",
    ],
    process: [
      {
        step: 1,
        title: "Wissen sammeln",
        description:
          "Wir sammeln die häufigsten Fragen und Ihre Unterlagen. Sie legen fest, was der Assistent beantworten darf — und was nicht.",
      },
      {
        step: 2,
        title: "Einrichten und testen",
        description:
          "Der Assistent wird mit Ihren Inhalten eingerichtet und mit echten Kundenfragen geprüft.",
      },
      {
        step: 3,
        title: "Live schalten",
        description:
          "Der Assistent geht auf Ihrer Website live. Sie sehen, welche Fragen gestellt werden, und wir verbessern laufend nach.",
      },
    ],
    targetGroups: [
      "Praxen, Studios und Dienstleister mit vielen Rückfragen",
      "Betriebe, die abends und am Wochenende Anfragen verlieren",
      "Teams, die am Telefon ständig unterbrochen werden",
      "Alle, die schneller antworten wollen, ohne mehr Personal",
    ],
    examples: [
      {
        title: "Häufige Fragen",
        description:
          "„Haben Sie samstags geöffnet?“, „Was kostet …?“ — der Assistent antwortet sofort und korrekt.",
      },
      {
        title: "Anfragen aufnehmen",
        description:
          "Der Assistent fragt die wichtigen Angaben ab und schickt Ihnen eine vollständige Anfrage statt einer halben E-Mail.",
      },
      {
        title: "Nach Feierabend",
        description:
          "Anfragen am Abend gehen nicht verloren: Der Kunde bekommt eine Antwort, Sie am nächsten Morgen eine Übersicht.",
      },
    ],
  },
  {
    slug: "betrieb-und-wartung",
    title: "Betrieb & Betreuung",
    seoTitle: "Betrieb & Betreuung Ihrer KI-Lösungen",
    shortDescription:
      "Ihre Automatisierungen laufen — wir sorgen dafür, dass das so bleibt. Überwachung, Anpassungen und Hilfe bei Problemen — mit Reaktionszeiten, die wir vorab gemeinsam festlegen.",
    icon: "Shield",
    idealFor:
      "Betriebe, die sich nicht um Technik kümmern wollen. Wir übernehmen den laufenden Betrieb — Sie konzentrieren sich auf Ihre Kunden.",
    features: [
      "Ihre Automatisierungen werden laufend überwacht",
      "Anpassungen, wenn sich Ihre Abläufe ändern",
      "Updates, wenn sich KI-Dienste oder Programme ändern",
      "Hilfe bei Problemen zu vereinbarten Reaktionszeiten",
      "Monatlicher Kurzbericht: Was lief, was wurde gespart",
      "Ein fester Ansprechpartner",
    ],
    process: [
      {
        step: 1,
        title: "Bestandsaufnahme",
        description:
          "Was läuft bereits? Wo gibt es Risiken? Was lässt sich verbessern?",
      },
      {
        step: 2,
        title: "Überwachung einrichten",
        description:
          "Wir richten Überwachung und Benachrichtigungen ein, damit Fehler auffallen, bevor Ihre Kunden sie bemerken.",
      },
      {
        step: 3,
        title: "Wir kümmern uns",
        description:
          "Laufende Betreuung und Anpassungen zu den vereinbarten Zeiten — Sie müssen sich nicht selbst um die Technik kümmern.",
      },
    ],
    targetGroups: [
      "Betriebe mit laufenden Automatisierungen",
      "Inhaber ohne Zeit für Technik",
      "Abläufe, die zuverlässig funktionieren müssen",
      "Alle, die einen festen Ansprechpartner wollen",
    ],
    examples: [
      {
        title: "Etwas ändert sich",
        description:
          "Neue Preisliste, neues Programm, neuer Ablauf — wir passen die Automatisierung an.",
      },
      {
        title: "Etwas hakt",
        description:
          "Ein Dienst ist nicht erreichbar oder liefert falsche Ergebnisse — wir merken es und beheben es.",
      },
      {
        title: "Es geht noch mehr",
        description:
          "Im Monatsbericht sehen Sie, wo sich weitere Aufgaben automatisieren lassen.",
      },
    ],
  },
];
