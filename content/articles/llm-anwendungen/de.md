---
title: "LLM-Anwendungen im Unternehmen: RAG, Tool-Calling, MCP und KI-Agenten verständlich erklärt"
description: "Welche LLM-Anwendungen Unternehmen bauen und wie: RAG, KI-Assistenten mit Tool-Calling, MCP-Server und Agenten — mit Vergleichstabelle und Risiken."
slug: llm-anwendungen-rag-mcp-agenten
date: 2026-12-11
category: technologie
tags: [LLM-Anwendungen, RAG, MCP, KI-Agenten, KI-Entwicklung, KI-Integration, Forward Deployed Engineer]
---

**LLM-Anwendungen sind Software, die ein großes Sprachmodell (Large Language Model) mit den Daten und Systemen eines Unternehmens verbindet.** Die vier wichtigsten Bausteine sind RAG für die Suche im eigenen Wissen, Tool-Calling für Aktionen in anderen Systemen, MCP als offener Standard für diese Anbindungen und Agenten für mehrstufige Aufgaben — und für die meisten Anwendungsfälle reicht ein einfacher Baustein völlig aus.

## Was ist eine LLM-Anwendung?

Ein Sprachmodell allein kennt weder Ihre Verträge noch Ihr Ticketsystem noch den aktuellen Lagerbestand. Es kann Texte verstehen und formulieren, aber es weiß nur, was in seinen Trainingsdaten stand. Eine LLM-Anwendung schließt diese Lücke: Sie gibt dem Modell zur richtigen Zeit die richtigen Informationen und — wo sinnvoll — die Möglichkeit, etwas zu tun.

Typische Beispiele aus der Praxis:

- ein interner Assistent, der Fragen zu Richtlinien, Handbüchern oder Produktdaten beantwortet,
- eine Vorqualifizierung eingehender E-Mails oder Tickets,
- das Auslesen strukturierter Daten aus Dokumenten wie Rechnungen oder Formularen,
- ein Assistent, der im CRM nachschlägt, einen Termin anlegt oder einen Entwurf vorbereitet.

Welche dieser Ideen sich für Ihr Unternehmen lohnt, ist eine eigene Frage. Dazu passt der Artikel [KI-Use-Cases finden und priorisieren](/de/artikel/ki-use-cases-finden-und-priorisieren/).

## RAG: Wie beantwortet KI Fragen zu Ihrem eigenen Wissen?

Retrieval-Augmented Generation (RAG) ist das häufigste Muster für LLM-Anwendungen. Die Idee: Bevor das Modell antwortet, sucht das System die passenden Textstellen aus Ihren Dokumenten heraus und gibt sie dem Modell mit. Das Modell formuliert die Antwort dann auf Basis dieser Quellen, nicht aus dem Gedächtnis.

Eine RAG-Pipeline besteht aus wenigen, aber entscheidenden Schritten:

1. **Dokumente aufbereiten:** PDFs, Wiki-Seiten, Tickets oder Datenbankeinträge werden eingelesen und bereinigt.
2. **Chunking:** Die Texte werden in sinnvolle Abschnitte zerlegt. Zu große Abschnitte verwässern die Suche, zu kleine verlieren den Zusammenhang.
3. **Embeddings:** Jeder Abschnitt wird in einen Zahlenvektor übersetzt, der seine Bedeutung abbildet. So findet die Suche auch Texte, die andere Wörter verwenden als die Frage.
4. **Vektordatenbank:** Die Vektoren werden gespeichert und durchsuchbar gemacht, etwa in PostgreSQL mit einer Vektor-Erweiterung oder in einer spezialisierten Datenbank wie Milvus.
5. **Retrieval und Antwort:** Zur Frage werden die ähnlichsten Abschnitte gesucht, oft kombiniert mit klassischer Stichwortsuche, und dem Modell übergeben.
6. **Quellen zitieren:** Die Antwort verweist auf die verwendeten Dokumente. Das schafft Vertrauen und macht Fehler sichtbar.

Der wichtigste Erfahrungswert: Die Qualität einer RAG-Anwendung hängt weniger vom Modell ab als von der Datenaufbereitung. Veraltete Dokumente, doppelte Versionen und schlecht strukturierte PDFs sind die häufigsten Ursachen für falsche Antworten.

## Tool-Calling: Wie kann ein KI-Assistent handeln?

Mit Tool-Calling (auch Function Calling) bekommt das Modell eine Liste von Funktionen, die es aufrufen darf, zum Beispiel „Kunde suchen“, „Bestellstatus abfragen“ oder „Termin anlegen“. Das Modell entscheidet anhand der Anfrage, welche Funktion mit welchen Parametern sinnvoll ist. Ausgeführt wird der Aufruf aber von Ihrer Anwendung, nicht vom Modell selbst.

Das ist ein wichtiger Punkt für die Sicherheit: Ihre Software prüft Berechtigungen, validiert Eingaben und entscheidet, ob eine Aktion direkt ausgeführt wird oder erst nach Bestätigung durch einen Menschen. Lesende Aktionen sind unkritisch, schreibende Aktionen wie das Versenden einer E-Mail oder das Ändern eines Datensatzes sollten bewusst abgesichert werden.

## MCP: Was ist das Model Context Protocol?

Das [Model Context Protocol (MCP)](https://modelcontextprotocol.io) ist ein offener Standard, den Anthropic im November 2024 vorgestellt hat. Es beschreibt, wie KI-Anwendungen einheitlich mit Werkzeugen und Datenquellen verbunden werden.

Vereinfacht gesagt: Statt für jede KI-Anwendung eine eigene Anbindung an Ihr CRM, Ihr Dokumentenarchiv oder Ihre Datenbank zu bauen, stellen Sie diese Systeme einmal als **MCP-Server** bereit. Jede kompatible KI-Anwendung, der **MCP-Client**, kann die freigegebenen Werkzeuge und Daten dann nutzen.

Für Unternehmen bringt MCP drei Vorteile:

- **Wiederverwendbarkeit:** Eine Anbindung, mehrere Anwendungen und Modelle.
- **Klare Grenzen:** Der MCP-Server legt fest, welche Aktionen und Daten überhaupt verfügbar sind.
- **Weniger Abhängigkeit:** Die Schnittstelle ist nicht an einen einzelnen KI-Anbieter gebunden.

MCP ersetzt keine saubere Architektur. Authentifizierung, Berechtigungen und Protokollierung müssen weiterhin auf Ihrer Seite geregelt sein. Mehr zur Anbindung an bestehende Systeme lesen Sie im Artikel [KI-Integration in bestehende Systeme](/de/artikel/ki-integration-in-bestehende-systeme/).

## KI-Agenten: Wann sind sie sinnvoll — und wann nicht?

Ein KI-Agent ist eine LLM-Anwendung, die selbstständig mehrere Schritte plant und ausführt: Er ruft ein Werkzeug auf, bewertet das Ergebnis, entscheidet über den nächsten Schritt und wiederholt das, bis die Aufgabe erledigt ist.

Das klingt nach der Lösung für alles, ist es aber nicht. Jeder zusätzliche Schritt kann Fehler einführen, kostet Zeit und Rechenleistung und macht das Verhalten schwerer vorhersagbar. Agenten lohnen sich, wenn

- der Lösungsweg tatsächlich von Fall zu Fall verschieden ist,
- mehrere Systeme in wechselnder Reihenfolge abgefragt werden müssen,
- Zwischenergebnisse überprüft und Fehler korrigiert werden sollen.

Keinen Agenten brauchen Sie, wenn der Ablauf immer gleich ist. Dann ist ein fester Workflow mit einzelnen KI-Schritten zuverlässiger, günstiger und leichter zu testen. Eine gute Faustregel: so einfach wie möglich beginnen und Autonomie nur dort hinzufügen, wo sie nachweislich hilft.

## RAG, Tool-Calling, Agent oder Fine-Tuning: Was passt wann?

| Ansatz | Geeignet für | Weniger geeignet für | Aufwand |
|---|---|---|---|
| **RAG** | Fragen zu internem Wissen, Antworten mit Quellenangabe, Inhalte, die sich oft ändern | Aktionen in anderen Systemen, Berechnungen über große Datenmengen | mittel, vor allem Datenaufbereitung |
| **Tool-Calling** | Daten live abfragen, klar definierte Aktionen auslösen | offene, mehrstufige Aufgaben ohne festen Ablauf | gering bis mittel |
| **Agent** | variable, mehrstufige Aufgaben über mehrere Systeme | wiederkehrende Abläufe mit festen Schritten | hoch, vor allem bei Tests und Kontrolle |
| **Fine-Tuning** | festen Stil, festes Ausgabeformat, sehr spezielle Fachsprache | aktuelles Wissen, Faktenwissen, das sich ändert | hoch, braucht gute Trainingsdaten |

In der Praxis werden die Ansätze kombiniert: Ein Assistent nutzt RAG für Wissensfragen und Tool-Calling für Aktionen, die Werkzeuge stellt ein MCP-Server bereit. Fine-Tuning ist selten der erste Schritt. Wissen gehört in den Kontext, nicht in die Modellgewichte.

## Modellagnostische Architektur: Warum Sie nicht auf ein Modell setzen sollten

Sprachmodelle entwickeln sich schnell. Neue Versionen erscheinen, Preise ändern sich, Anbieter passen ihre Bedingungen an. Eine robuste LLM-Anwendung ist deshalb so gebaut, dass das Modell austauschbar bleibt:

- **Eine Abstraktionsschicht** zwischen Anwendung und Modell-API, damit ein Wechsel keine Neuentwicklung bedeutet.
- **Wahlfreiheit beim Hosting:** große Anbieter, in der EU gehostete Modelle oder Open-Source-Modelle auf eigener Infrastruktur, je nach Datenschutzanforderung.
- **Eigene Testsätze**, mit denen Sie vor einem Wechsel prüfen, ob das neue Modell für Ihre Aufgaben mindestens genauso gut ist.

Gerade der letzte Punkt wird oft unterschätzt. Wie Sie Qualität messbar machen, beschreibt der Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Welche Risiken haben LLM-Anwendungen?

- **Halluzinationen:** Modelle können überzeugend klingende, aber falsche Antworten erzeugen. Gegenmittel: RAG mit Quellenangabe, klare Anweisungen, im Zweifel „weiß ich nicht“ statt einer Vermutung, und systematische Tests.
- **Berechtigungen:** Ein Assistent darf nur sehen, was auch der jeweilige Nutzer sehen darf. Rechte müssen bei der Suche und bei jedem Tool-Aufruf geprüft werden, nicht erst in der Oberfläche.
- **Prompt Injection:** Eingeschleuste Anweisungen in Dokumenten oder E-Mails können das Modell zu unerwünschten Aktionen verleiten. Schreibende Aktionen deshalb begrenzen und bei Bedarf bestätigen lassen.
- **Datenschutz:** DSGVO, Auftragsverarbeitung, Speicherort und Löschfristen klären, bevor personenbezogene Daten an ein Modell gehen. Auch der EU AI Act stellt je nach Anwendungsfall Anforderungen.
- **Kosten:** Jede Anfrage kostet Rechenleistung. Lange Kontexte, viele Agentenschritte und fehlendes Caching treiben die Kosten. Ein Monitoring pro Anwendungsfall gehört von Anfang an dazu.

## Wie eine LLM-Anwendung entsteht

Erfolgreiche Projekte folgen meist demselben Weg: ein klar umrissener Anwendungsfall, ein schneller [KI-Prototyp mit echten Daten](/de/artikel/ki-prototyp-mit-echten-daten/), messbare Qualitätskriterien, die Integration in die bestehenden Systeme und schließlich der stabile Betrieb mit Monitoring.

Diese Strecke von der Idee bis zur Produktion ist die Aufgabe eines [Forward Deployed Engineers](/de/artikel/was-ist-ein-forward-deployed-engineer/). Ich arbeite seit 2015 an verteilten Systemen, unter anderem als Engineer bei SAP und als Consultant bei Accenture, und baue in eigenen Produkten RAG-Pipelines und MCP-Schnittstellen selbst.

## Fazit

LLM-Anwendungen sind kein Hexenwerk, aber auch kein Selbstläufer. RAG, Tool-Calling, MCP und Agenten sind Bausteine mit klaren Stärken und Grenzen. Den Unterschied machen die Daten, die Integration, die Tests und der Betrieb — und die Entscheidung, nicht mehr Komplexität einzubauen als nötig.

Sie planen eine LLM-Anwendung oder wollen einen bestehenden Prototyp in Produktion bringen? [Auf der Leistungsseite erfahren Sie, wie ich als freiberuflicher Forward Deployed Engineer arbeite.](/de/leistungen/) Über das [Formular für Projektanfragen](/de/leistungen/#projekt) können Sie Ihr Vorhaben beschreiben und auch gleich ein Budget angeben.
