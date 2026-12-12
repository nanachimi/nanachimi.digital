---
title: "KI-Use-Cases finden und priorisieren: So arbeitet ein Forward Deployed Engineer in der Discovery"
description: "Wie ein Forward Deployed Engineer KI-Use-Cases im Unternehmen findet, bewertet und priorisiert: Kriterien, einfaches Scoring, Datencheck und Erfolgskriterien."
slug: ki-use-cases-finden-und-priorisieren
date: 2026-12-11
category: digitalisierung
tags: [KI-Use-Cases, Discovery, Forward Deployed Engineer, KI-Beratung, KI-Integration]
---

**KI-Use-Cases findet man nicht im Konferenzraum, sondern in den Abläufen eines Unternehmens: dort, wo Menschen täglich wiederkehrende Arbeit mit Texten, Dokumenten oder Daten erledigen.** Ein Forward Deployed Engineer (FDE) schaut sich diese Abläufe vor Ort an, bewertet jeden möglichen Anwendungsfall nach Nutzen, Machbarkeit, Datenlage und Risiko und priorisiert erst dann — bevor eine einzige Zeile Code entsteht.

## Warum die Discovery vor der Entwicklung kommt

Viele KI-Projekte beginnen mit einer Technologie statt mit einem Problem: „Wir sollten etwas mit Sprachmodellen machen." Das Ergebnis ist oft eine Demo, die beeindruckt, aber keinen einzigen Ablauf im Alltag verändert.

Die Discovery-Phase dreht die Reihenfolge um. Zuerst wird geklärt, welche Aufgabe besser werden soll, für wen und woran man den Erfolg erkennt. Erst danach fällt die Entscheidung, ob KI — oder eine einfachere Lösung — die richtige Antwort ist.

Das ist keine Bürokratie, sondern Risikoreduktion: Ein falsch gewählter Anwendungsfall kostet Wochen an Entwicklung, ein gut gewählter spart sie.

## Wie findet man KI-Use-Cases im Unternehmen?

Die besten Hinweise kommen von den Menschen, die die Arbeit machen — nicht aus Strategiepapieren. Bewährt haben sich:

- **Arbeitsplätze begleiten:** einige Stunden neben Sachbearbeitung, Kundenservice oder Vertrieb sitzen und zusehen, wie Vorgänge tatsächlich bearbeitet werden.
- **Nach Wiederholung fragen:** „Welche Aufgabe erledigen Sie jeden Tag auf die gleiche Weise?" und „Wo übertragen Sie Informationen von einem System ins andere?"
- **Engpässe suchen:** Wo stauen sich Vorgänge? Wo warten Kunden oder Kollegen auf Antworten?
- **Dokumente und Postfächer ansehen:** Eingangs-E-Mails, Formulare, Verträge, Tickets — mit Einverständnis und unter Beachtung des Datenschutzes.
- **Die Systemlandschaft kartieren:** Welche Daten liegen wo, und welche Schnittstellen gibt es bereits?

Typische Kandidaten für KI sind Aufgaben mit unstrukturiertem Text: Anfragen klassifizieren und weiterleiten, Informationen aus Dokumenten extrahieren, Antworten auf Basis interner Wissensquellen entwerfen, lange Vorgänge zusammenfassen. Weniger geeignet sind Aufgaben, die exakte Berechnungen verlangen oder bei denen jeder Fehler gravierende Folgen hat und nicht mehr geprüft werden kann.

## Welche Kriterien machen einen guten Anwendungsfall aus?

Ein guter KI-Use-Case erfüllt mehrere Bedingungen gleichzeitig:

1. **Klarer Nutzen:** Die Aufgabe kommt häufig vor, bindet spürbar Zeit oder verzögert etwas Wichtiges.
2. **Technische Machbarkeit:** Aktuelle Sprachmodelle lösen die Aufgabe in ausreichender Qualität — das lässt sich mit echten Beispielen schnell prüfen.
3. **Verfügbare Daten:** Die nötigen Informationen sind zugänglich, brauchbar und dürfen verarbeitet werden.
4. **Beherrschbares Risiko:** Fehler sind erkennbar und korrigierbar, etwa weil ein Mensch das Ergebnis vor dem Versand prüft.
5. **Integrierbarkeit:** Die Lösung lässt sich in bestehende Systeme und Abläufe einbinden, statt als weiteres Werkzeug daneben zu stehen.
6. **Messbarkeit:** Es ist klar, woran man nach dem Go-live erkennt, ob es besser geworden ist.

## Ein einfaches Scoring zur Priorisierung

Für die Priorisierung reicht meist eine einfache Tabelle. Jeder Anwendungsfall erhält pro Kriterium 1 bis 5 Punkte. Risiko und Aufwand werden so bewertet, dass eine hohe Zahl immer „gut" bedeutet.

| Kriterium | Leitfrage | Punkte (1–5) |
|---|---|---|
| Nutzen | Wie viel Zeit, Qualität oder Kundenzufriedenheit steht auf dem Spiel? | 5 = sehr hoch |
| Machbarkeit | Löst ein Modell die Aufgabe mit echten Beispielen gut genug? | 5 = klar ja |
| Datenlage | Sind die Daten zugänglich, sauber und rechtlich nutzbar? | 5 = sofort nutzbar |
| Risiko | Wie gut lassen sich Fehler erkennen und abfangen? | 5 = sehr gut |
| Aufwand | Wie groß ist der Aufwand für Integration und Betrieb? | 5 = gering |

Wichtiger als die exakte Punktzahl ist die Diskussion darüber. Wenn Fachbereich und IT einen Fall sehr unterschiedlich bewerten, ist das ein Signal, genauer hinzusehen.

Eine einfache Regel hilft: Ein Anwendungsfall mit sehr schwacher Bewertung bei Datenlage oder Risiko rückt nicht nach oben, egal wie groß der Nutzen erscheint. Oft landet man so bei einem Fall mit mittlerem Nutzen und hoher Machbarkeit als Startpunkt. Das ist gewollt: Ein erster Erfolg im Produktivbetrieb schafft Vertrauen — und die technische Grundlage für ambitioniertere Fälle.

## Den Datencheck nicht überspringen

Die meisten Überraschungen in KI-Projekten haben mit Daten zu tun. Vor jeder Entscheidung sollten diese Fragen beantwortet sein:

- **Wo liegen die Daten?** Im ERP, im Dokumentenmanagement, in E-Mail-Postfächern, in Excel-Dateien auf Netzlaufwerken?
- **Wie kommt man heran?** Gibt es eine API, einen Export — oder nur manuellen Zugriff?
- **Wie gut sind sie?** Vollständig, aktuell, einheitlich — oder voller Dubletten und Freitext?
- **Was darf verarbeitet werden?** Personenbezogene Daten, Betriebsgeheimnisse, Vorgaben aus DSGVO und internen Richtlinien — und damit auch die Frage, welche Modelle und Hosting-Standorte in Frage kommen.
- **Gibt es Beispiele mit bekanntem Ergebnis?** Bereits abgeschlossene Vorgänge sind wertvoll, weil sich an ihnen später die Qualität der KI messen lässt.

Ein kurzer Test mit einigen Dutzend echten Beispielen sagt meist mehr als jede Annahme in einer Präsentation.

## Erfolgskriterien festlegen, bevor gebaut wird

Bevor die Entwicklung beginnt, sollte schriftlich feststehen, woran Erfolg gemessen wird. Gute Erfolgskriterien sind konkret und überprüfbar, zum Beispiel:

- der Anteil korrekt klassifizierter Anfragen, gemessen an einem festen Testdatensatz,
- die Bearbeitungszeit pro Vorgang vor und nach der Einführung,
- der Anteil der KI-Entwürfe, die ohne inhaltliche Änderung übernommen werden,
- harte Grenzen, die nie überschritten werden dürfen — etwa: keine Antwort ohne Quellenangabe.

Diese Kriterien werden später zur Grundlage für [Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/). Ohne sie bleibt jede Diskussion über Qualität eine Frage des Bauchgefühls.

## Wer gehört an den Tisch?

Ein Anwendungsfall scheitert selten an der Technik allein, sondern oft daran, dass jemand Wichtiges zu spät beteiligt wurde. In der Discovery sollten diese Rollen mitreden:

- **Fachbereich:** die Menschen, die die Arbeit heute machen und die Lösung morgen nutzen,
- **verantwortliche Führungskraft:** entscheidet über Priorität und Ressourcen,
- **IT und Betrieb:** kennen Systeme, Schnittstellen und Sicherheitsvorgaben,
- **Datenschutz und gegebenenfalls Betriebsrat:** früh einbinden, nicht erst kurz vor dem Go-live,
- **Informationssicherheit:** vor allem bei sensiblen Daten oder externen Modellanbietern.

## Typische Fehler in der Discovery

- **Mit der Technologie beginnen:** „Wir brauchen einen Chatbot" ist noch kein Anwendungsfall.
- **Zu groß starten:** Ein Fall, der fünf Abteilungen und drei Systeme betrifft, eignet sich selten als erster.
- **Nur mit dem Management sprechen:** Wer die Arbeit nicht selbst macht, unterschätzt die Ausnahmen.
- **Die Datenlage annehmen statt prüfen:** „Die Daten haben wir" heißt oft: irgendwo, in irgendeinem Format.
- **Keine Erfolgskriterien:** Dann lässt sich nach dem Pilot nicht sauber entscheiden, ob es weitergeht.
- **KI um jeden Preis:** Manchmal ist eine Regel, ein besseres Formular oder eine Schnittstelle die einfachere und robustere Lösung.

## Was am Ende der Discovery vorliegt

Die Discovery ist abgeschlossen, wenn eine fundierte Entscheidung möglich ist. Typische Ergebnisse:

1. **Eine priorisierte Liste von Anwendungsfällen** mit Bewertung und Begründung.
2. **Eine Beschreibung des gewählten Falls:** heutiger Ablauf, Zielablauf, beteiligte Systeme und Schnittstellen.
3. **Ein Datenbefund:** Quellen, Zugriffswege, Qualität, rechtlicher Rahmen.
4. **Erfolgskriterien und ein erster Testdatensatz** aus echten Beispielen.
5. **Bekannte Risiken und offene Fragen** — jeweils mit einer verantwortlichen Person.
6. **Ein Vorschlag für den nächsten Schritt:** meist ein [KI-Prototyp mit echten Daten](/de/artikel/ki-prototyp-mit-echten-daten/), manchmal auch die ehrliche Empfehlung, (noch) nicht mit KI zu starten.

## Fazit

Gute KI-Use-Cases entstehen durch genaues Hinsehen: Abläufe vor Ort verstehen, Nutzen, Machbarkeit, Daten und Risiko nüchtern bewerten und den Erfolg vorher festlegen. Genau hier setzt ein [Forward Deployed Engineer](/de/artikel/was-ist-ein-forward-deployed-engineer/) an: Er verbindet KI-Beratung mit Entwicklung und begleitet den gewählten Anwendungsfall anschließend bis in die Produktion.

Seit 2015 arbeite ich an Softwaresystemen in großen Organisationen, unter anderem als Engineer bei SAP und als Consultant bei Accenture. Sie möchten herausfinden, welcher KI-Anwendungsfall sich in Ihrem Unternehmen wirklich lohnt? [Hier erfahren Sie, wie ich als freiberuflicher Forward Deployed Engineer arbeite](/de/leistungen/) — oder [beschreiben Sie Ihr Vorhaben direkt im Projektformular](/de/leistungen/#projekt). Dort können Sie auch einen Budgetrahmen angeben.
