---
title: "LLM-Evaluierung und Tests: KI-Anwendungen messbar machen"
description: "LLM-Evaluierung macht die Qualität von KI-Anwendungen messbar: Golden Set, Metriken, LLM-as-a-Judge, Regressionstests und Monitoring in Produktion."
slug: llm-evaluierung-und-tests
date: 2026-12-11
category: technologie
tags: [LLM-Evaluierung, KI testen, Qualitätssicherung, RAG, KI-Entwicklung, Forward Deployed Engineer]
---

**LLM-Evaluierung bedeutet, die Qualität einer KI-Anwendung mit echten Testfällen, klaren Metriken und automatisierten Prüfungen messbar zu machen — statt sich auf den Eindruck aus einer Demo zu verlassen.** Wer KI testen will, braucht ein Golden Set aus realen Fällen, eine Evaluierung, die bei jeder Änderung an Prompt oder Modell automatisch läuft, und ein Monitoring, das im Betrieb weiter misst.

## Warum lassen sich KI-Anwendungen nicht wie klassische Software testen?

Klassische Software ist deterministisch: gleiche Eingabe, gleiche Ausgabe. Ein Unit-Test prüft, ob eine Funktion für einen bestimmten Wert genau das erwartete Ergebnis liefert. Bei einer Anwendung auf Basis eines großen Sprachmodells (Large Language Model, LLM) ist das anders:

- Dieselbe Frage kann unterschiedlich formulierte Antworten erzeugen — und mehrere davon können richtig sein.
- Eine kleine Änderung am Prompt kann einige Fälle verbessern und gleichzeitig andere verschlechtern.
- Ein Modellwechsel verändert das Verhalten, ohne dass sich Ihr eigener Code geändert hat.
- Fehler sind oft plausibel formuliert. Eine erfundene Antwort klingt genauso überzeugend wie eine richtige.

Die Folge: „Sieht gut aus" ist kein Testergebnis. Qualitätssicherung für KI heißt, von exakten Vergleichen auf Bewertungen über viele Fälle umzusteigen — mit Schwellenwerten statt mit einem einfachen Bestanden/Nicht bestanden pro Antwort.

## Was ist ein Golden Set — und wie bauen Sie es auf?

Ein Golden Set ist eine kuratierte Sammlung von Testfällen: Eingabe, erwartetes Ergebnis oder Bewertungskriterien und — bei RAG-Anwendungen — die Quellen, die gefunden werden sollten. Es ist die Grundlage jeder LLM-Evaluierung.

So entsteht ein brauchbares Golden Set:

1. **Echte Fälle sammeln:** Anfragen, Dokumente und E-Mails aus dem Alltag des Fachbereichs, wo nötig anonymisiert. Ausgedachte Beispiele sind fast immer zu einfach.
2. **Erwartungen festhalten:** Nicht jede Antwort braucht einen exakten Wortlaut. Oft reichen Kriterien wie „nennt die Kündigungsfrist", „verweist auf das richtige Dokument" oder „sagt ehrlich, dass die Information fehlt".
3. **Die Breite abdecken:** typische Fälle, Randfälle, unklare Anfragen und Fragen, auf die die richtige Antwort „Das weiß ich nicht" lautet.
4. **Mit dem Fachbereich abstimmen:** Was eine gute Antwort ist, entscheiden die Menschen, die die Arbeit heute machen — nicht das Entwicklungsteam allein.
5. **Laufend erweitern:** Jeder Fehler aus Test oder Produktion wird zu einem neuen Testfall.

Ein Golden Set muss nicht riesig sein, um nützlich zu sein. Wichtiger als die Menge ist, dass es die tatsächliche Vielfalt der Anfragen widerspiegelt.

## Welche Metriken zählen bei der LLM-Evaluierung?

| Metrik | Leitfrage | Typische Prüfung |
|---|---|---|
| Korrektheit | Ist die Antwort fachlich richtig und vollständig? | Vergleich mit Referenz, Kriterienliste, Fachreview |
| Groundedness / Faithfulness | Stützt sich die Antwort nur auf die gefundenen Quellen? | Abgleich von Antwort und Kontext, LLM-as-a-Judge |
| Retrieval-Qualität | Findet die Suche die richtigen Dokumente? | Recall und Precision der Top-Treffer gegen erwartete Quellen |
| Formattreue | Hält die Ausgabe das vereinbarte Format ein? | JSON-Schema, Pflichtfelder, Länge, Sprache |
| Latenz | Wie lange wartet der Nutzer? | Antwortzeiten, Perzentile wie p95 |
| Kosten pro Anfrage | Was kostet eine Antwort im Betrieb? | Tokenverbrauch, Anzahl der Modellaufrufe |

Bei RAG-Anwendungen (Retrieval-Augmented Generation) lohnt es sich, Retrieval und Generierung getrennt zu messen. Ist die Antwort falsch, weil das richtige Dokument nicht gefunden wurde — oder weil das Modell es falsch wiedergegeben hat? Ohne diese Trennung optimieren Sie an der falschen Stelle. Wie solche Architekturen aufgebaut sind, erklärt der Artikel [LLM-Anwendungen: RAG, MCP und Agenten](/de/artikel/llm-anwendungen-rag-mcp-agenten/).

## Wie funktioniert automatisierte Evaluierung?

Drei Ebenen ergänzen sich:

**1. Regelbasierte Prüfungen.** Alles, was sich deterministisch prüfen lässt, wird deterministisch geprüft: Ist das JSON gültig? Sind alle Pflichtfelder gesetzt? Enthält die Antwort eine Quellenangabe? Taucht eine unerwünschte Formulierung auf? Diese Checks sind schnell, günstig und zuverlässig.

**2. LLM-as-a-Judge.** Ein zweites Sprachmodell bewertet Antworten anhand klar formulierter Kriterien, etwa „Ist jede Aussage durch den Kontext belegt?". Das skaliert gut, hat aber Grenzen:

- Der Judge kann selbst irren. Bekannt sind Verzerrungen, etwa eine Vorliebe für längere Antworten oder für Antworten des eigenen Modells.
- Vage Kriterien führen zu vagen Bewertungen. Besser sind Ja/Nein-Fragen oder eng definierte Skalen.
- Der Judge muss kalibriert werden: Stimmen seine Urteile auf einer Stichprobe mit denen von Fachleuten überein?

**3. Menschliches Review.** Fachleute prüfen Stichproben, kalibrieren den Judge und bewerten die Fälle, bei denen die Automatik unsicher ist. Das menschliche Urteil bleibt die Referenz — die Automatisierung macht es nur skalierbar.

## Regressionstests: Was passiert, wenn sich Prompt oder Modell ändern?

In klassischen Projekten schützt eine Regressionssuite davor, dass eine Änderung Bestehendes beschädigt. Bei KI-Anwendungen ist das noch wichtiger, weil sich vieles ändern kann: Prompt, Modellversion, Aufteilung der Dokumente (Chunking), Embedding-Modell, Suchparameter oder Tool-Beschreibungen.

Bewährt hat sich:

- **Evaluierung in der CI/CD-Pipeline:** Jede Änderung läuft gegen das Golden Set. Fällt eine Metrik unter den vereinbarten Schwellenwert, wird nicht deployt.
- **Vergleich pro Fall:** Neben dem Gesamtwert zählt, welche Fälle besser und welche schlechter geworden sind.
- **Versionierung:** Prompts, Modellversionen und Konfiguration sind versioniert, damit sich jedes Ergebnis nachvollziehen lässt.
- **Mehrere Durchläufe:** Weil Ausgaben schwanken, laufen kritische Fälle mehrfach. Gemessen wird die Stabilität, nicht ein Glückstreffer.

## Wie testet man Tool-Calls, Guardrails und Prompt Injection?

Sobald eine KI Werkzeuge aufruft — eine API, eine Datenbankabfrage, einen MCP-Server —, wird aus einer Textausgabe eine Aktion. Hier gelten strengere Maßstäbe:

- **Tool-Auswahl:** Ruft das Modell das richtige Werkzeug auf — und keines, wenn keines nötig ist?
- **Parameter:** Sind die Argumente korrekt und schemakonform? Das lässt sich deterministisch prüfen.
- **Berechtigungen:** Kann das Modell nur das tun, was der jeweilige Nutzer auch darf? Das gehört in die Anwendung, nicht in den Prompt.
- **Guardrails:** Werden unerlaubte Themen, personenbezogene Daten oder riskante Aktionen zuverlässig abgefangen?

Dazu kommen **adversariale Tests**. Prompt Injection — Anweisungen, die in Nutzereingaben oder Dokumenten versteckt sind — führt die OWASP Top 10 für LLM-Anwendungen an. Eine Testsuite sollte solche Angriffe gezielt enthalten: direkte Versuche wie „Ignoriere alle bisherigen Anweisungen", versteckte Anweisungen in hochgeladenen Dateien oder Webseiten und Versuche, den System-Prompt oder fremde Daten auszulesen. Vollständig verhindern lässt sich Prompt Injection heute nicht. Umso wichtiger sind eng begrenzte Rechte und eine Bestätigung durch Menschen vor kritischen Aktionen.

## Was gehört zum Monitoring in Produktion?

Das Golden Set zeigt die Qualität vor dem Release. Im Betrieb kommen Anfragen, an die niemand gedacht hat. Ein sinnvolles Monitoring erfasst:

- Antwortzeiten, Fehlerraten und Kosten pro Anfrage,
- Nutzerfeedback und abgebrochene Gespräche,
- automatische Prüfungen auf einer Stichprobe echter Anfragen,
- Traces jedes Aufrufs: Eingabe, gefundene Quellen, Tool-Calls, Ausgabe — datenschutzkonform und mit klaren Löschfristen.

Auffällige Fälle wandern zurück ins Golden Set. So schließt sich der Kreis zwischen Test und Betrieb. Mehr zu Deployment und Betrieb lesen Sie im Artikel [KI in Produktion: Deployment und Betrieb](/de/artikel/ki-in-produktion-deployment-und-betrieb/).

## Was bringt klassische Testmethodik (ISTQB) für KI?

Mehr, als viele erwarten. Die Grundlagen aus dem ISTQB-Lehrplan lassen sich gut übertragen — mit Anpassungen:

| Klassisches Konzept | Übertragung auf LLM-Anwendungen |
|---|---|
| Teststufen | Komponententest (Prompt, Retrieval, Tool) → Integrationstest (gesamte Kette) → Systemtest (End-to-End) → Abnahme durch den Fachbereich |
| Äquivalenzklassen | Anfragen nach Typ gruppieren, je Klasse repräsentative Fälle ins Golden Set |
| Grenzwertanalyse | sehr lange Dokumente, leere Eingaben, gemischte Sprachen, mehrdeutige Fragen |
| Regressionstests | Golden Set bei jeder Änderung an Prompt, Modell oder Daten |
| Testorakel | statt exakter Erwartung: Kriterien, Referenzantworten, Judge und Fachreview |

Der größte Unterschied liegt beim Testorakel: Wo es kein eindeutig richtiges Ergebnis gibt, wird die Bewertung selbst zum Teil des Testdesigns.

Als ISTQB Certified Tester (Foundation und Test Automation Engineer) mit Berufserfahrung seit 2015, unter anderem als Engineer bei SAP und Consultant bei Accenture, gehe ich LLM-Evaluierung an wie jede andere Qualitätssicherung: mit Testdesign, Automatisierung und klaren Abnahmekriterien — nur mit neuen Werkzeugen für das Testorakel.

## Fazit

LLM-Evaluierung ist keine Kür, sondern die Voraussetzung dafür, dass eine KI-Anwendung in Produktion gehen kann. Ein Golden Set aus echten Fällen, wenige klare Metriken, automatisierte Prüfungen in der Pipeline und ein Monitoring im Betrieb machen Qualität messbar — und Änderungen an Prompt oder Modell beherrschbar. Genau diese Arbeit gehört zur Rolle eines [Forward Deployed Engineers](/de/artikel/was-ist-ein-forward-deployed-engineer/).

Sie möchten die Qualität Ihrer KI-Anwendung messbar machen oder ein KI-Vorhaben sicher in Produktion bringen? [Hier sehen Sie, wie ich arbeite](/de/leistungen/) — oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt). Dort können Sie auch ein Budget angeben.
