---
title: "KI-Integration in bestehende Systeme: APIs, SAP, Kafka und DSGVO in der Praxis"
description: "KI-Integration in bestehende Systeme: wie KI sicher an APIs, Datenbanken, Kafka, SAP und Postfächer angebunden wird — mit Rechten, DSGVO und Logging."
slug: ki-integration-in-bestehende-systeme
date: 2026-12-11
category: technologie
tags: [KI-Integration, Systemintegration, SAP, Kafka, DSGVO, Forward Deployed Engineer]
---

**KI-Integration in bestehende Systeme bedeutet, eine KI-Anwendung so an APIs, Datenbanken, Event-Streams, ERP-Systeme wie SAP und Postfächer anzubinden, dass sie mit echten Daten arbeitet — und dabei Berechtigungen, DSGVO und Nachvollziehbarkeit einhält.** Erst diese Anbindung macht aus einer überzeugenden Demo ein Werkzeug, das im Alltag eines Unternehmens Arbeit abnimmt.

## Warum scheitern KI-Projekte so oft an der Integration?

Ein Sprachmodell (auf Englisch: Large Language Model, kurz LLM) kann Texte verstehen, zusammenfassen und Entscheidungen vorbereiten. Aber es kennt weder Ihre Kundenaufträge noch Ihre Lagerbestände oder Ihre Verträge. Diese Informationen liegen in Systemen, die über Jahre gewachsen sind: ein ERP, ein Dokumentenarchiv, mehrere Datenbanken, dazu E-Mail-Postfächer und Dateiablagen.

Im Prototyp werden diese Daten oft per Hand exportiert. In der Produktion geht das nicht mehr. Dann stellen sich Fragen, die mit KI wenig und mit Systemintegration viel zu tun haben:

- Wie kommt die KI an aktuelle Daten, ohne die Quellsysteme zu belasten?
- Wer darf welche Daten sehen — und gilt das auch für die KI?
- Was passiert, wenn ein angebundenes System nicht erreichbar ist?
- Wie lässt sich später nachvollziehen, auf welcher Grundlage die KI eine Antwort gegeben hat?

Wer diese Fragen früh beantwortet, spart sich teure Umbauten kurz vor dem Go-live.

## Welche Systeme muss eine KI typischerweise anbinden?

| System | Typische Rolle für die KI | Worauf achten |
|---|---|---|
| **REST- und GraphQL-APIs** | Daten abfragen, Aktionen auslösen | Authentifizierung, Rate Limits, Fehlerbehandlung |
| **Datenbanken** (z. B. PostgreSQL, Oracle) | Stammdaten, Historie, Kennzahlen | lesender Zugriff, Views statt Vollzugriff, Last |
| **Event-Streams** (z. B. Apache Kafka) | auf neue Ereignisse reagieren | Reihenfolge, Wiederholungen, Idempotenz |
| **ERP wie SAP** | Aufträge, Rechnungen, Materialstamm | offizielle Schnittstellen (z. B. OData, BAPIs), Berechtigungskonzept |
| **Dokumentenmanagement und Archive** | Verträge, Handbücher, Akten als Wissensquelle | Versionen, Aufbewahrungsfristen, Zugriffsrechte |
| **E-Mail und digitale Posteingänge** | Anfragen klassifizieren, Antworten vorbereiten | personenbezogene Daten, Anhänge, Weiterleitung an Menschen |
| **Altsysteme** | Daten, die nirgendwo sonst liegen | oft keine API: Export, Datei-Schnittstelle oder Adapter |

Die KI-Anwendung selbst greift dabei selten direkt auf alles zu. Bewährt hat sich eine schmale Integrationsschicht: eigene Dienste oder Tools mit klar definierten Funktionen, die die KI aufrufen darf. Das Model Context Protocol (MCP) ist ein Standard, um solche Werkzeuge für Sprachmodelle bereitzustellen — mehr dazu im Artikel über [LLM-Anwendungen mit RAG, MCP und Agenten](/de/artikel/llm-anwendungen-rag-mcp-agenten/).

## Welches Integrationsmuster passt zu welchem Anwendungsfall?

Nicht jede KI-Funktion muss in Echtzeit antworten. Die Wahl des Musters entscheidet über Antwortzeiten, Robustheit und Kosten.

| Muster | Wie es funktioniert | Passt gut für |
|---|---|---|
| **Synchroner API-Aufruf** | Anfrage rein, Antwort raus, der Nutzer wartet | Assistenten im Chat, Suche, kurze Auskünfte |
| **Asynchron über Events oder Queues** | ein Ereignis (z. B. „neue Rechnung eingegangen") stößt die Verarbeitung an, das Ergebnis kommt später | Dokumentenverarbeitung, Klassifizierung, längere Abläufe |
| **Batch** | regelmäßige Verarbeitung großer Mengen, z. B. nachts | Auswertungen, Datenbereinigung, Aufbau eines Suchindex |
| **Human-in-the-Loop** | die KI schlägt vor, ein Mensch prüft und gibt frei | alles, was nach außen geht oder Geld, Verträge und Personen betrifft |

In der Praxis werden die Muster kombiniert. Ein Beispiel: Eingehende E-Mails landen als Event in Kafka, ein Dienst klassifiziert sie asynchron mit einem Sprachmodell, schlägt eine Antwort vor — und eine Sachbearbeiterin gibt sie mit einem Klick frei oder korrigiert sie. Das Sprachmodell entscheidet nichts endgültig; es spart Zeit bei der Vorbereitung.

Asynchrone Verarbeitung hat einen oft unterschätzten Vorteil: Sprachmodelle sind langsamer und weniger berechenbar als klassische Dienste. Eine Queue fängt Lastspitzen und kurzzeitige Ausfälle des Modellanbieters ab, ohne dass Nutzer Fehlermeldungen sehen.

## Lesen, vorschlagen, handeln: Zugriff schrittweise erweitern

Ein sicherer Weg ist, die Rechte der KI in Stufen zu erweitern:

1. **Lesen:** Die KI beantwortet Fragen auf Basis bestehender Daten.
2. **Vorschlagen:** Die KI bereitet Entwürfe vor — eine Antwort, eine Buchung, einen Auftrag —, ein Mensch gibt frei.
3. **Handeln:** Die KI führt eng begrenzte Aktionen selbst aus, mit Limits, Protokollierung und der Möglichkeit, sie zurückzunehmen.

Jede Stufe wird erst freigeschaltet, wenn die vorherige messbar zuverlässig funktioniert. Wie man das misst, beschreibt der Artikel über [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Berechtigungen: Die KI darf nur sehen, was der Nutzer sehen darf

Das ist der wichtigste Grundsatz bei der KI-Integration und gleichzeitig der häufigste Fehler. Wird eine KI mit einem technischen Konto angebunden, das alles lesen darf, kann sie einem Mitarbeiter Informationen aus Personalakten, Vorstandsprotokollen oder fremden Kundenakten zeigen — nicht aus böser Absicht, sondern weil niemand es verhindert hat.

Bewährte Regeln:

- **Identität durchreichen:** Die KI fragt Daten im Namen des angemeldeten Nutzers ab (z. B. über OAuth 2.0 oder das bestehende Single Sign-on), nicht mit einem Generalschlüssel.
- **Berechtigungen bei der Suche prüfen:** Wenn Dokumente für eine semantische Suche (RAG) indexiert werden, müssen die Zugriffsrechte mitgespeichert und bei jeder Abfrage gefiltert werden.
- **Minimale Rechte für Werkzeuge:** Jedes Tool, das die KI aufrufen kann, bekommt genau die Rechte, die es braucht — und nicht mehr.
- **Eingaben misstrauen:** Inhalte aus E-Mails oder Dokumenten können versteckte Anweisungen enthalten (Prompt Injection). Kritische Aktionen dürfen nie allein davon abhängen, was in einem Text steht.

## Datenschutz: Was bedeutet die DSGVO für die KI-Integration?

Sobald personenbezogene Daten verarbeitet werden — und das ist bei E-Mails, Kundenanfragen oder Personalprozessen fast immer der Fall —, gilt die DSGVO. Für die Architektur heißt das konkret:

- **Auftragsverarbeitung:** Mit jedem externen Dienstleister, der Daten verarbeitet, auch dem Anbieter des Sprachmodells, braucht es einen Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO.
- **Speicherort:** Viele Modellanbieter und Cloud-Plattformen bieten eine Verarbeitung in EU-Rechenzentren an. Alternativ lassen sich offene Modelle selbst betreiben.
- **Datensparsamkeit:** Nur die Daten an das Modell schicken, die für die Aufgabe nötig sind. Namen, Adressen oder Kontonummern lassen sich oft vorher pseudonymisieren und nach der Antwort wieder einsetzen.
- **Speicherdauer:** Klären, ob Eingaben und Ausgaben beim Anbieter gespeichert oder für Training genutzt werden, und eigene Logs mit Löschfristen versehen.

Diese Punkte sind technische Leitplanken, keine Rechtsberatung. Die rechtliche Bewertung gehört in die Hände Ihrer Rechtsabteilung bzw. Ihres Datenschutzbeauftragten — am besten von Anfang an, nicht erst vor dem Go-live.

## Nachvollziehbarkeit: Logging von Anfang an einplanen

Wenn eine KI-Antwort falsch war, müssen Sie beantworten können: Welche Eingabe kam an? Welche Daten wurden abgerufen? Welches Modell in welcher Version hat geantwortet? Wer hat das Ergebnis freigegeben?

Dafür braucht es ein strukturiertes Protokoll pro Vorgang, mit einer durchgängigen ID über alle beteiligten Systeme hinweg. So lassen sich Fehler analysieren, Testfälle aus echten Problemen ableiten und Kosten pro Anwendungsfall verfolgen. Personenbezogene Inhalte im Log werden dabei selbst wieder zur Datenschutzfrage: Lieber Referenzen speichern als vollständige Texte, und Löschfristen festlegen.

Ein weiterer Grund, Nachvollziehbarkeit von Anfang an einzuplanen, ist der **EU AI Act**. Die KI-Verordnung der EU ist 2024 in Kraft getreten und gilt schrittweise. Sie verfolgt einen risikobasierten Ansatz: Für Hochrisiko-Systeme verlangt sie unter anderem automatische Protokollierung und menschliche Aufsicht, für andere Systeme gelten vor allem Transparenzpflichten. Welche Pflichten auf Ihre Anwendung zutreffen, ist eine rechtliche Einordnung. Aber ein System, das Entscheidungen protokolliert und Freigaben durch Menschen vorsieht, ist für jede dieser Einordnungen besser vorbereitet als eines, bei dem man Logging nachträglich einbauen muss.

Wie Monitoring und Betrieb danach aussehen, beschreibt der Artikel über [KI in Produktion: Deployment und Betrieb](/de/artikel/ki-in-produktion-deployment-und-betrieb/).

## Typische Fehler bei der KI-Integration

- **Direkter Vollzugriff auf Produktivdatenbanken:** belastet Systeme und hebelt Berechtigungen aus. Besser: Views, Read-Replicas oder dedizierte Schnittstellen.
- **Fehlende Fehlerbehandlung:** Modellanbieter haben Ausfälle und Limits. Ohne Wiederholungen, Timeouts und einen sinnvollen Rückfallweg steht der Prozess still.
- **Keine Idempotenz bei Events:** Wird ein Kafka-Event doppelt verarbeitet, darf nicht zweimal gebucht oder zweimal gemailt werden.
- **Veraltete Daten im Suchindex:** Wenn ein Vertrag im Archiv geändert wird, muss der Index nachziehen — sonst antwortet die KI mit dem alten Stand.
- **SAP und Altsysteme unterschätzen:** Schnittstellen, Berechtigungen und Freigabeprozesse brauchen Zeit und die richtigen Ansprechpartner. Das gehört in die Planung, nicht in die letzte Woche.
- **Kein Mensch im Ablauf:** Bei Vorgängen mit Außenwirkung ist eine Freigabestufe am Anfang fast immer die richtige Wahl.

## Wer setzt eine KI-Integration um?

KI-Integration liegt zwischen den Disziplinen: Sie verlangt Wissen über Sprachmodelle, aber vor allem solides Software Engineering in gewachsenen Systemlandschaften. Genau dafür gibt es die Rolle des [Forward Deployed Engineers](/de/artikel/was-ist-ein-forward-deployed-engineer/): jemand, der im Team des Kunden arbeitet, die Systeme vor Ort kennenlernt und die Lösung bis in den Betrieb begleitet — statt nur ein Konzept zu liefern.

Ich arbeite seit 2015 an verteilten Systemen, unter anderem als Engineer bei SAP und als Berater bei Accenture, in großen Programmen mit Microservices, Kafka und Spring Boot. Diese Erfahrung mit Systemintegration ist bei KI-Projekten oft entscheidender als die Wahl des Modells.

## Fazit

Ein KI-Modell allein schafft noch keinen Nutzen. Den Wert bringt die Integration: saubere Schnittstellen zu APIs, Datenbanken, Kafka, SAP und Postfächern, ein passendes Integrationsmuster, Berechtigungen, die auch für die KI gelten, DSGVO-konforme Datenflüsse und ein Logging, das jede Antwort nachvollziehbar macht. Wer das von Anfang an mitdenkt, bringt KI schneller und sicherer in den Alltag.

Sie möchten eine KI-Anwendung an Ihre bestehenden Systeme anbinden? [Hier finden Sie meine Leistungen als freiberuflicher Forward Deployed Engineer](/de/leistungen/) — oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt). Dort können Sie auch ein Budget angeben.
