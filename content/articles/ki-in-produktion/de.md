---
title: "KI in Produktion: Deployment und Betrieb von KI-Anwendungen"
description: "KI in Produktion bringen: Deployment, Monitoring, Kostenkontrolle, Sicherheit, DSGVO und EU AI Act — plus Go-live-Checkliste für LLM-Anwendungen."
slug: ki-in-produktion-deployment-und-betrieb
date: 2026-12-11
category: technologie
tags: [KI in Produktion, LLMOps, MLOps, Deployment, Betrieb, Kubernetes, Forward Deployed Engineer]
---

**KI in Produktion zu bringen heißt, eine KI-Anwendung so auszurollen und zu betreiben, dass sie zuverlässig, sicher, bezahlbar und nachvollziehbar läuft — jeden Tag, nicht nur in der Demo.** Dazu gehören ein reproduzierbares Deployment, Monitoring von Qualität und Kosten, klare Sicherheits- und Datenschutzregeln und eine Übergabe, mit der Ihr Team die Lösung selbst weiterführen kann.

## Warum ist KI in Produktion schwieriger als klassische Software?

Eine klassische Anwendung verhält sich deterministisch: gleiche Eingabe, gleiche Ausgabe. Eine Anwendung mit großen Sprachmodellen (LLM) tut das nicht. Die Antworten variieren, der Anbieter aktualisiert das Modell, und schon eine kleine Änderung am Prompt kann das Verhalten spürbar verschieben.

Dazu kommen neue Fragen, die es bei herkömmlicher Software kaum gab:

- **Qualität:** Woran erkennen Sie, dass die Antworten schlechter werden?
- **Kosten:** Jede Anfrage verbraucht Tokens und kostet Geld — abhängig von Nutzung und Modell.
- **Sicherheit:** Eingaben in natürlicher Sprache öffnen neue Angriffswege, etwa Prompt Injection.
- **Regulierung:** DSGVO und EU AI Act stellen Anforderungen an Daten, Transparenz und Nachvollziehbarkeit.

Die Disziplin, die sich darum kümmert, heißt MLOps — bei Sprachmodellen zunehmend LLMOps. Im Kern ist es solides Software Engineering, ergänzt um das, was KI besonders macht.

## Wie sieht ein sauberes Deployment aus?

Das Ziel: Jede Version lässt sich reproduzierbar bauen, testen, ausrollen und bei Bedarf in Minuten zurückrollen.

- **Container:** Die Anwendung läuft in einem Docker-Image mit festen Versionen aller Abhängigkeiten. Was in der Testumgebung läuft, läuft auch in Produktion.
- **Orchestrierung:** Kubernetes übernimmt Skalierung, Neustarts und Health Checks. Für kleinere Anwendungen genügt oft eine einfachere Plattform — entscheidend ist, dass der Betrieb zur Größe des Teams passt.
- **CI/CD-Pipeline:** Jeder Commit durchläuft automatisch Linting, Tests, Build, Evaluierung der KI-Antworten und Deployment. Nichts geht von Hand in Produktion.
- **Gestaffelter Rollout:** Neue Versionen erreichen zuerst einen kleinen Teil der Nutzer (Canary) oder laufen parallel zur alten Version (Blue-Green). Erst wenn die Kennzahlen stimmen, folgt der Rest.
- **Feature Flags:** Neue KI-Funktionen lassen sich ohne neues Deployment ein- und ausschalten — etwa nur für eine Abteilung.
- **Rollback:** Ein Klick oder ein automatischer Rückfall, wenn Smoke Tests nach dem Deployment fehlschlagen.

## Modelle und Prompts als versionierte Artefakte

Bei KI-Anwendungen ist der Code nur ein Teil des Verhaltens. Ebenso wichtig sind Modellversion, Prompts, Parameter wie die Temperatur und bei RAG-Systemen der Index der Dokumente. All das gehört versioniert, genau wie Code:

- **Feste Modellversionen** statt eines Alias, der sich beim Anbieter still ändert.
- **Prompts im Repository**, mit Review und Änderungshistorie — nicht in einer Datenbank, die jemand nebenbei anpasst.
- **Konfiguration pro Umgebung:** Entwicklung, Test und Produktion klar getrennt.
- **Evaluierung vor jedem Wechsel:** Ein neues Modell oder ein geänderter Prompt muss denselben Testkatalog bestehen wie die alte Version.

Wie Sie solche Testkataloge aufbauen, beschreibt der Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Was sollten Sie im Betrieb überwachen?

Monitoring und Observability machen sichtbar, was die Anwendung tatsächlich tut. Für KI-Anwendungen reichen CPU und Speicher nicht.

| Bereich | Was Sie messen | Warum |
|---|---|---|
| Verfügbarkeit | Fehlerraten, Timeouts, Ausfälle des Modellanbieters | Störungen erkennen, bevor Nutzer sie melden |
| Latenz | Antwortzeit, Zeit bis zum ersten Token | Akzeptanz im Alltag hängt stark davon ab |
| Nutzung und Kosten | Tokens pro Anfrage, pro Nutzer, pro Funktion | Budget einhalten, Ausreißer finden |
| Antwortqualität | Stichproben, automatische Bewertungen, Nutzerfeedback | schleichende Verschlechterung erkennen |
| Drift | Veränderung der Eingaben und Ergebnisse über die Zeit | neue Themen, neue Daten, geändertes Modellverhalten |
| Sicherheit | auffällige Eingaben, abgelehnte Tool-Aufrufe | Missbrauch früh bemerken |

Wichtig ist das Tracing: Jede Anfrage sollte sich vom Eingang über Retrieval und Modellaufruf bis zur Antwort nachverfolgen lassen. Und für jede Kennzahl braucht es einen Schwellwert und eine Person, die bei einem Alarm reagiert.

## Wie behalten Sie die Kosten im Griff?

Die Kosten einer KI-Anwendung wachsen mit der Nutzung. Ohne Kontrolle fällt ein Problem oft erst mit der Monatsrechnung auf. Bewährte Hebel:

- **Passende Modellwahl:** Nicht jede Aufgabe braucht das größte Modell. Klassifizieren oder Extrahieren gelingt oft mit einem kleineren, günstigeren Modell.
- **Caching:** Wiederkehrende Anfragen und gleichbleibende Prompt-Teile nicht jedes Mal neu berechnen.
- **Kontext begrenzen:** Nur die relevanten Dokumente mitschicken, nicht alles, was verfügbar ist.
- **Limits:** Obergrenzen pro Nutzer, pro Anfrage und pro Tag, dazu Budget-Alarme beim Anbieter.
- **Transparenz:** Kosten pro Funktion auswerten, damit Sie wissen, welcher Anwendungsfall sich trägt.

## Sicherheit: Was ist bei KI-Anwendungen anders?

Die Grundlagen bleiben: Secrets wie API-Schlüssel gehören in einen Secret Store, nie in den Code. Zugriffsrechte folgen dem Prinzip der minimalen Rechte. Hinzu kommen KI-spezifische Risiken:

- **Prompt Injection:** Manipulierte Eingaben oder Dokumente versuchen, das Modell zu anderen Handlungen zu verleiten. Gegenmaßnahmen: Eingaben und Ausgaben prüfen, dem Modell nur die nötigen Werkzeuge geben und kritische Aktionen bestätigen lassen.
- **Berechtigungen beim Retrieval:** Ein RAG-System darf nur Dokumente zurückgeben, die der jeweilige Nutzer auch sehen darf.
- **Tool-Aufrufe und Agenten:** Schreibende Aktionen in Fremdsystemen brauchen enge Grenzen und eine Protokollierung.
- **Audit-Logs:** Wer hat wann was gefragt, welche Quellen wurden genutzt, welche Aktion wurde ausgelöst?

Mehr zu Architekturen mit RAG, MCP und Agenten finden Sie im Artikel [LLM-Anwendungen: RAG, MCP und Agenten](/de/artikel/llm-anwendungen-rag-mcp-agenten/).

## Datenschutz und EU AI Act

Sobald personenbezogene Daten verarbeitet werden, gilt die DSGVO. In der Praxis bedeutet das:

- **Datenminimierung:** Nur die Daten an das Modell senden, die für die Aufgabe nötig sind; wo möglich pseudonymisieren.
- **Speicherort:** Hosting und Modellanbieter mit Verarbeitung in der EU bevorzugen und Auftragsverarbeitungsverträge abschließen.
- **Aufbewahrung und Löschung:** Festlegen, wie lange Eingaben, Antworten und Logs gespeichert werden — und die Löschung automatisieren.
- **Training:** Vertraglich klären, ob der Anbieter Ihre Daten für eigenes Training nutzt.

Der EU AI Act ergänzt das um Anforderungen, die je nach Risikoklasse der Anwendung unterschiedlich ausfallen. Typische Themen sind technische Dokumentation, Protokollierung, menschliche Aufsicht und Transparenz gegenüber Nutzern, etwa der Hinweis, dass sie mit einer KI interagieren. Technisch lässt sich vieles davon von Anfang an mitbauen. Die rechtliche Einordnung gehört in die Hände Ihrer Datenschutz- und Rechtsabteilung; dieser Artikel ist keine Rechtsberatung.

## Dokumentation, Runbooks und Übergabe

Eine Lösung ist erst dann wirklich in Produktion, wenn Ihr Team sie ohne den Entwickler betreiben kann. Dazu gehören:

- **Architektur-Dokumentation:** Komponenten, Datenflüsse, externe Abhängigkeiten, Entscheidungen und ihre Gründe.
- **Runbooks:** Was tun, wenn der Modellanbieter ausfällt, die Kosten springen oder die Qualität sinkt? Schritt für Schritt, ohne Interpretationsspielraum.
- **Betriebsverantwortung:** Wer erhält Alarme, wer entscheidet über Modellwechsel, wer pflegt Prompts und Testfälle?
- **Wissenstransfer:** Pair Programming, gemeinsame Deployments und Reviews, bis Ihr Team die Pipeline selbst bedient.

Genau hier arbeitet ein [Forward Deployed Engineer](/de/artikel/was-ist-ein-forward-deployed-engineer/): im Team des Kunden, bis die Lösung stabil läuft und das Wissen im Haus ist.

## Go-live-Checkliste für KI-Anwendungen

- Docker-Image und Deployment reproduzierbar, CI/CD-Pipeline vollständig automatisiert
- Rollback getestet, Smoke Tests nach jedem Deployment
- Modellversion, Prompts und Konfiguration versioniert
- Evaluierungs-Testkatalog besteht, Ergebnisse dokumentiert
- Monitoring für Fehler, Latenz, Tokens, Kosten und Qualität mit Alarmen
- Budget-Limits und Rate Limits aktiv
- Secrets im Secret Store, Zugriffsrechte minimal
- Schutz gegen Prompt Injection, Berechtigungen im Retrieval geprüft
- Audit-Logs aktiv, Aufbewahrungsfristen und Löschung automatisiert
- Auftragsverarbeitung geklärt, EU-Hosting wo nötig
- Transparenzhinweise und menschliche Aufsicht umgesetzt, wo erforderlich
- Runbooks geschrieben, Verantwortliche benannt, Team eingearbeitet
- Gestaffelter Rollout geplant, Feature Flags bereit

## Fazit

KI in Produktion ist weniger eine Frage des Modells als eine Frage der Disziplin: reproduzierbares Deployment, messbare Qualität, kontrollierte Kosten, Sicherheit und Datenschutz von Anfang an — und eine Übergabe, die Ihr Team unabhängig macht. Wer diese Punkte vor dem Go-live klärt, erspart sich teure Überraschungen danach.

Seit 2015 entwickle ich verteilte Systeme, unter anderem als Engineer bei SAP und als Consultant bei Accenture, und betreibe eigene Produkte in Produktion. Als Certified Kubernetes Application Developer (CKAD) und ISTQB-zertifizierter Test Automation Engineer begleite ich KI-Anwendungen als freiberuflicher Forward Deployed Engineer bis in den stabilen Betrieb.

Sie möchten eine KI-Anwendung in Produktion bringen? [Hier sehen Sie, wie ich arbeite](/de/leistungen/) — oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt). Dort können Sie auch Ihr Budget angeben.
