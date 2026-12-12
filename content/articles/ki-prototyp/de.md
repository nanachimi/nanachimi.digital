---
title: "KI-Prototyp mit echten Daten: Warum ein Proof of Concept ohne Praxisdaten wenig beweist"
description: "Ein KI-Prototyp beweist nur etwas, wenn er mit echten Daten getestet wird. Wie Sie ihn abgrenzen, Daten DSGVO-konform nutzen und über Go/No-Go entscheiden."
slug: ki-prototyp-mit-echten-daten
date: 2026-12-11
category: technologie
tags: [KI-Prototyp, Proof of Concept, KI-Entwicklung, KI-Beratung, Forward Deployed Engineer]
---

**Ein KI-Prototyp ist nur dann aussagekräftig, wenn er mit echten Daten und echten Beispielen aus Ihrem Unternehmen gebaut und getestet wird.** Demo-Daten und Annahmen zeigen, dass eine Technik grundsätzlich funktioniert — aber nicht, ob sie Ihr Problem in Ihrem Alltag zuverlässig löst. Ob KI-Beratung, KI-Entwicklung oder beides: Am Anfang sollte ein kleiner, ehrlicher Test stehen.

## Warum Demo-Daten in die Irre führen

Demo-Daten sind sauber, vollständig und meist so gewählt, dass das Ergebnis überzeugt. Die Wirklichkeit sieht anders aus: eingescannte Rechnungen mit schiefen Seiten, E-Mails mit drei Themen auf einmal, Produktnamen in fünf Schreibweisen, interne Abkürzungen, die nur das Team kennt.

Eine KI-Lösung (englisch: AI), die auf einem sauberen Beispiel glänzt, kann an genau diesen Details scheitern. Wer den Proof of Concept mit erfundenen Daten führt, testet deshalb vor allem eines: ob die Demo gut gemacht ist. Mit echten Daten dagegen sehen Sie früh,

- wie gut die KI mit Ihren tatsächlichen Formaten und Sonderfällen umgeht,
- wo die Daten selbst unvollständig oder widersprüchlich sind,
- welche Fehler auftreten und wie teuer sie im Alltag wären,
- ob der Fachbereich das Ergebnis überhaupt nutzen würde.

## Prototyp, Proof of Concept, MVP: was ist was?

Die Begriffe werden oft vermischt. Für ein KI-Vorhaben hilft eine klare Trennung:

| Stufe | Beantwortet die Frage | Typisches Ergebnis |
|---|---|---|
| Proof of Concept | Lässt sich die Aufgabe mit KI überhaupt lösen? | Messwerte auf einer Stichprobe echter Fälle |
| Prototyp | Wie würde die Lösung im Arbeitsablauf aussehen? | Bedienbare Version, die der Fachbereich ausprobiert |
| MVP / Pilot | Funktioniert sie im echten Betrieb mit echten Nutzern? | Eingeschränkter Produktiveinsatz mit Monitoring |

In der Praxis verschwimmen Proof of Concept und Prototyp oft — entscheidend ist, dass beide auf echten Daten beruhen und eine klare Frage beantworten.

## Wie grenzen Sie einen KI-Prototyp in kurzer Zeit ab?

Ein guter Prototyp ist bewusst klein. Er soll eine Frage beantworten, nicht ein Produkt vorwegnehmen. Bewährt hat sich folgende Abgrenzung:

1. **Ein Anwendungsfall, ein Ablauf:** etwa „eingehende Anfragen klassifizieren und an die richtige Stelle weiterleiten“ — nicht „Kundenservice mit KI verbessern“. Wie Sie den richtigen Fall auswählen, beschreibt der Artikel [KI-Use-Cases finden und priorisieren](/de/artikel/ki-use-cases-finden-und-priorisieren/).
2. **Eine feste Zeitspanne:** wenige Wochen, nicht Monate. Ein Zeitrahmen zwingt zu Entscheidungen.
3. **Klare Grenzen:** Was ist ausdrücklich nicht Teil des Prototyps? Benutzerverwaltung, vollständige Integration und Hochverfügbarkeit gehören meist in eine spätere Phase.
4. **Benannte Ansprechpartner:** jemand aus dem Fachbereich, der die Fälle kennt, und jemand aus der IT, der den Datenzugang ermöglicht.

## Welche Daten gehören in den Prototyp?

Nicht alle Daten, sondern eine **repräsentative Stichprobe**. Sie sollte enthalten:

- **typische Fälle**, die den Großteil des Alltags ausmachen,
- **schwierige Fälle**, an denen auch erfahrene Mitarbeitende kurz überlegen,
- **Randfälle und Fehler**: unvollständige Formulare, falsche Anhänge, gemischte Sprachen,
- **eine bekannte richtige Antwort** zu jedem Fall, damit sich das Ergebnis überhaupt bewerten lässt.

### Datenschutz: anonymisieren oder pseudonymisieren?

Echte Daten heißt nicht: ungeschützte Daten. Die DSGVO unterscheidet zwei Wege, die oft verwechselt werden:

- **Anonymisierte Daten** lassen sich keiner Person mehr zuordnen. Sie fallen nicht mehr unter die DSGVO. Echte Anonymisierung ist bei Freitext allerdings schwierig, weil Namen, Adressen oder Details im Text versteckt sein können.
- **Pseudonymisierte Daten** — etwa mit Namen ersetzt durch Kennungen — bleiben personenbezogene Daten. Für sie gelten weiterhin alle Pflichten der DSGVO.

Für einen Prototyp heißt das konkret: so wenige personenbezogene Daten wie möglich (Datenminimierung), Zugriff nur für die Beteiligten, eine klare Löschfrist nach Projektende und — wenn ein externer KI-Dienst die Daten verarbeitet — ein Auftragsverarbeitungsvertrag und eine bewusste Wahl des Speicherorts. Binden Sie Ihre Datenschutzbeauftragten früh ein; das spart später Wochen.

## Erfolgskriterien vorher festlegen

Der häufigste Fehler bei einem Proof of Concept: Erst nach der Demo wird überlegt, was „gut genug“ bedeutet. Dann entscheidet der Eindruck, nicht das Ergebnis. Legen Sie vor dem ersten Test fest:

- **Qualität:** Wie viele Fälle der Stichprobe müssen richtig gelöst werden? Welche Fehler sind tolerierbar, welche nicht?
- **Nutzen:** Welche Zeit soll eingespart, welcher Engpass beseitigt werden — gemessen am heutigen Ablauf?
- **Rahmen:** Antwortzeit, Kosten pro Vorgang, Datenschutzanforderungen.
- **Ausstiegskriterium:** Bei welchem Ergebnis hören wir auf?

Aus der Stichprobe mit bekannten Antworten wird so ein erster Testdatensatz. Er ist später die Grundlage für systematische Tests — mehr dazu im Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Wie holen Sie Feedback aus dem Fachbereich ein?

Messwerte allein reichen nicht. Eine Antwort kann formal korrekt und trotzdem unbrauchbar sein — zu lang, im falschen Ton, an der falschen Stelle im Ablauf. Deshalb gehört der Fachbereich von Anfang an dazu:

- **Kurze Zyklen:** regelmäßig eine lauffähige Version zeigen, nicht erst am Ende.
- **Echte Aufgaben:** Mitarbeitende bearbeiten echte Fälle mit dem Prototyp, statt eine Präsentation anzusehen.
- **Konkrete Rückmeldungen sammeln:** pro Fall „passt“, „passt mit Korrektur“ oder „unbrauchbar“, mit einem Satz Begründung.
- **Fehler ernst nehmen:** Jeder gemeldete Fehler wird ein neuer Testfall.

So entsteht ein gemeinsames Bild davon, was die KI kann und was nicht — und eine ehrliche Grundlage für die Entscheidung.

## Go oder No-Go: Wann weitermachen, wann aufhören?

Am Ende des Prototyps steht eine bewusste Entscheidung, keine automatische Verlängerung.

| Ergebnis | Empfehlung |
|---|---|
| Erfolgskriterien erreicht, Fachbereich will es nutzen | **Go:** Pilot im echten Betrieb planen |
| Knapp verfehlt, Ursachen klar und lösbar (z. B. Datenqualität) | **Iteration:** eine kurze, begrenzte Runde nachschärfen |
| Deutlich verfehlt oder Nutzen unklar | **No-Go:** stoppen, Erkenntnisse dokumentieren |
| Technik funktioniert, aber Prozess passt nicht | **Neu zuschneiden:** Anwendungsfall anpassen statt Technik verbessern |

Ein No-Go ist kein Scheitern. Ein Prototyp, der früh zeigt, dass sich ein Vorhaben nicht lohnt, hat seinen Zweck erfüllt — und spart das Budget, das sonst in ein halbfertiges Produkt geflossen wäre.

## Von der Demo zur Produktion: was dann noch fehlt

Ein gelungener Prototyp ist ein Anfang, kein fertiges System. Bis zum stabilen Betrieb kommen typischerweise hinzu:

- **Integration** in bestehende Systeme, Berechtigungen und Abläufe — siehe [KI-Integration in bestehende Systeme](/de/artikel/ki-integration-in-bestehende-systeme/),
- **automatisierte Tests** und Regressionstests bei jedem Modell- oder Prompt-Wechsel,
- **Monitoring** von Qualität, Fehlern und Kosten,
- **Sicherheit und Datenschutz** im Dauerbetrieb, nicht nur in der Testphase,
- **Dokumentation und Übergabe** an das interne Team.

Wer diese Punkte schon beim Prototyp mitdenkt, baut ihn so, dass Teile weiterverwendet werden können, statt ihn später wegzuwerfen. Genau an dieser Lücke zwischen Demo und Produktion setzt die Rolle des [Forward Deployed Engineer](/de/artikel/was-ist-ein-forward-deployed-engineer/) an.

## Wie ich KI-Prototypen angehe

Ich arbeite seit 2015 an verteilten Systemen, unter anderem als Engineer bei SAP und als Berater bei Accenture, und baue eigene Produkte wie Zoomlupe und LosMach — einschließlich RAG-Pipelines und MCP-Schnittstellen. Als ISTQB-zertifizierter Test Automation Engineer lege ich besonderen Wert auf eines: Ein Prototyp braucht von Anfang an Testfälle aus der Praxis, sonst bleibt die Entscheidung Bauchgefühl.

## Fazit

Ein KI-Prototyp soll eine ehrliche Antwort liefern: Lohnt sich dieses Vorhaben in Ihrem Unternehmen — ja oder nein? Diese Antwort gibt es nur mit echten, datenschutzkonform aufbereiteten Daten, vorab festgelegten Erfolgskriterien und einem Fachbereich, der aktiv mitarbeitet. Alles andere ist eine Demo.

Sie planen einen KI-Prototyp oder einen Proof of Concept? [Hier erfahren Sie, wie ich als freiberuflicher Forward Deployed Engineer arbeite](/de/leistungen/), oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt) — dort können Sie auch ein Budget angeben.
