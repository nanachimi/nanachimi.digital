---
title: "Digitales Postfach und Eingangspost mit KI: klassifizieren, Daten auslesen, weiterleiten — mit eBO und beBPo"
description: "Digitales Postfach mit KI: Eingangspost klassifizieren, Daten auslesen und weiterleiten — mit E-Rechnung, eBO, beBPo, GoBD und menschlicher Prüfung."
slug: digitales-postfach-eingangspost-ki-ebo-bebpo
date: 2026-12-13
category: digitalisierung
tags: [Digitales Postfach, Posteingang, Eingangspost, KI-Klassifizierung, Datenextraktion, eBO, beBPo, E-Rechnung, GoBD]
---

**Ein digitales Postfach führt alle Eingänge — gescannte Briefe, E-Mails, E-Rechnungen, Portale und elektronische Rechtspostfächer wie eBO oder beBPo — an einer Stelle zusammen, erkennt mit KI, worum es geht, liest die wichtigen Daten aus und leitet jedes Dokument an die richtige Stelle weiter.** Die KI bereitet vor; deterministische Prüfungen und Menschen entscheiden dort, wo Fehler teuer werden — vor allem bei Fristen aus Gerichts- und Behördenpost.

Dieser Artikel richtet sich an Fach- und IT-Verantwortliche, die ihren Posteingang digitalisieren oder automatisieren wollen. Er beschreibt die technische Umsetzung und ersetzt keine Rechtsberatung.

## Was ist ein digitales Postfach?

Gemeint ist kein einzelnes Produkt, sondern ein Ablauf: Jeder Eingang, egal über welchen Kanal, landet in einem gemeinsamen Eingangskorb, wird erkannt, angereichert und weitergeleitet. Die Kanäle unterscheiden sich stark — und damit auch, wie viel KI überhaupt nötig ist.

| Kanal | Beispiele | Format | Was die Verarbeitung leisten muss |
|---|---|---|---|
| **Papierpost** | Briefe, Bescheide, Lieferscheine | Scan (Bild oder PDF) | Texterkennung (OCR), Dokumentart erkennen, Daten auslesen |
| **E-Mail** | Anfragen, Bestellungen, Reklamationen | Text plus Anhänge | Anhänge trennen, Anliegen erkennen, Zuständigkeit bestimmen |
| **E-Rechnung** | XRechnung, ZUGFeRD | strukturiertes XML | keine OCR: validieren und Daten direkt übernehmen |
| **Portale und Konten** | Lieferantenportale, Mein Unternehmenskonto | Download oder Schnittstelle | Abruf automatisieren, Benachrichtigungen auswerten |
| **Elektronische Rechtspostfächer** | eBO, beBPo, beA | Nachricht mit PDF und XML-Metadaten | Metadaten lesen, Fristen markieren, an Menschen übergeben |

Der wichtigste Grundsatz: **Strukturierte Daten zuerst.** Wo ein Eingang bereits maschinenlesbare Daten mitbringt (E-Rechnung, XJustiz-Metadaten), werden diese gelesen — nicht der Text per KI interpretiert. Sprachmodelle kommen dort zum Einsatz, wo nur Text oder Bild vorliegt.

## Welche elektronischen Postfächer gibt es im deutschen Rechtsverkehr?

Der elektronische Rechtsverkehr (ERV) mit Gerichten läuft über das **EGVP** (Elektronisches Gerichts- und Verwaltungspostfach), eine Infrastruktur, die seit Dezember 2004 in Betrieb ist. Die Postfächer kommunizieren über das Protokoll **OSCI**; die Teilnehmer sind identifiziert und in einem Verzeichnisdienst (SAFE) eingetragen. Welche Wege als **sichere Übermittlungswege** gelten — also ohne qualifizierte elektronische Signatur auskommen —, legt [§ 130a Abs. 4 ZPO](https://www.gesetze-im-internet.de/zpo/__130a.html) fest; die technischen Einzelheiten regelt die [Elektronischer-Rechtsverkehr-Verordnung (ERVV)](https://www.gesetze-im-internet.de/ervv/).

| Postfach | Für wen | Rechtsgrundlage | Seit |
|---|---|---|---|
| **beA** — besonderes elektronisches Anwaltspostfach | Rechtsanwältinnen und Rechtsanwälte | § 31a BRAO; § 130a Abs. 4 Nr. 1 ZPO | 2016 |
| **beN** — besonderes elektronisches Notarpostfach | Notarinnen und Notare | § 78n BNotO; § 130a Abs. 4 Nr. 1 ZPO | 1. Januar 2018 |
| **beSt** — besonderes elektronisches Steuerberaterpostfach | Steuerberaterinnen und Steuerberater | § 86d StBerG; § 130a Abs. 4 Nr. 1 ZPO | 1. Januar 2023 |
| **beBPo** — besonderes elektronisches Behördenpostfach | Behörden und juristische Personen des öffentlichen Rechts | §§ 6–9 ERVV; § 130a Abs. 4 Nr. 2 ZPO | 1. Januar 2018 |
| **eBO** — besonderes elektronisches Bürger- und Organisationenpostfach | Bürgerinnen und Bürger, Unternehmen, Verbände, Sachverständige und andere Organisationen | §§ 10–12 ERVV; § 130a Abs. 4 Nr. 3 ZPO | 1. Januar 2022 |
| **Mein Justizpostfach** | Privatpersonen mit BundID-Konto | § 13 ERVV; § 130a Abs. 4 Nr. 4 ZPO (Postfach eines Nutzerkontos nach OZG) | Pilotbetrieb seit Oktober 2023 |

Seit dem 1. Januar 2022 müssen Anwälte und Behörden Schriftsätze, Anträge und Erklärungen an Gerichte elektronisch einreichen ([§ 130d ZPO](https://www.gesetze-im-internet.de/zpo/__130d.html)). Für Behörden ist ein sicherer Übermittlungsweg — in der Regel das beBPo — deshalb Pflicht und kein Zusatz.

**De-Mail** ist kein Thema mehr: Mit dem Gesetz zur Entwicklung und Erprobung eines Online-Verfahrens in der Zivilgerichtsbarkeit (in Kraft seit 23. Dezember 2025) wurde sie als sicherer Übermittlungsweg aus den Verfahrensordnungen gestrichen, und das [De-Mail-Gesetz](https://www.gesetze-im-internet.de/de-mail-g/) tritt mit Ablauf des 31. Dezember 2026 außer Kraft. Wer bisher per De-Mail mit Gerichten kommuniziert hat, braucht einen anderen Weg — für Organisationen ist das in der Regel das eBO.

### Was bedeutet das technisch für das eBO?

- **Software ist nötig:** Für das eBO brauchen Sie ein Softwareprodukt; die Justiz listet auf [egvp.justiz.de](https://egvp.justiz.de/buerger_organisationen/index.php) mehrere kostenpflichtige Produkte. Die Software richtet das Postfach ein, versendet und holt Nachrichten ab. Wie sich die Nachrichten an DMS oder Fachverfahren übergeben lassen, hängt vom Produkt ab — das gehört in die Auswahl.
- **Identifizierung:** Personen identifizieren sich am einfachsten mit der Online-Ausweisfunktion, Organisationen können ein elektronisches Siegel nutzen. Für die Anmeldung braucht es Ausweis, Signaturkarte oder ein prüfbares Softwarezertifikat — also ein Konzept, wer im Unternehmen Zugriff hat und wie Vertretungen geregelt sind.
- **Strukturierte Metadaten:** Nachrichten aus der Justiz enthalten eine Datei `xjustiz_nachricht.xml` mit Metadaten im Standard XJustiz, etwa Aktenzeichen und Gericht. Diese Daten liest die Pipeline direkt aus. Der eigentliche Inhalt — Anträge, Beschlüsse, Fristen — steht aber im angehängten PDF.
- **Zustellung wirkt ohne Öffnen:** Hat ein Unternehmen der elektronischen Zustellung zugestimmt — die Einreichung über einen sicheren Übermittlungsweg in einem Verfahren gilt bereits als Zustimmung —, gilt ein Dokument nach [§ 173 Abs. 4 ZPO](https://www.gesetze-im-internet.de/zpo/__173.html) am vierten Tag nach dem in der automatisierten Eingangsbestätigung genannten Tag als zugestellt. Die Frist läuft also, auch wenn niemand das Postfach öffnet. Der automatische, überwachte Abruf ist deshalb Pflicht der Technik, nicht Kür.

### Und die Post von Behörden?

Auch die Verwaltung stellt zunehmend elektronisch zu. Das Onlinezugangsgesetz (OZG) definiert Nutzerkonten mit Postfach — das Bürgerkonto für natürliche Personen und das Organisationskonto für Unternehmen und Behörden ([§ 2 OZG](https://www.gesetze-im-internet.de/ozg/__2.html)). Für Unternehmen ist das in der Praxis **Mein Unternehmenskonto**: Behörden stellen Bescheide und Mitteilungen in dessen Postfach zu; der Zugang läuft über ein ELSTER-Organisationszertifikat. Für Steuerverwaltungsakte, die zum Datenabruf bereitgestellt werden, gilt: Sie gelten am vierten Tag nach der Bereitstellung als bekannt gegeben ([§ 122a AO](https://www.gesetze-im-internet.de/ao_1977/__122a.html)). Auch hier gilt: Abrufen und Fristen erfassen gehört in den Ablauf, nicht in den Kalender einer einzelnen Person.

## Warum braucht eine E-Rechnung keine KI?

Seit dem 1. Januar 2025 müssen inländische Unternehmen E-Rechnungen empfangen können. Eine E-Rechnung ist eine Rechnung in einem **strukturierten elektronischen Format** nach der europäischen Norm **EN 16931** — ein einfaches PDF zählt nicht dazu. Für den Empfang genügt laut [Finanzverwaltung NRW](https://www.finanzamt.nrw.de/steuerinfos/unternehmen/umsatzsteuer/ordnungsgemaesse-rechnungen) ein E-Mail-Postfach. Zwei Formate sind verbreitet:

| Format | Aufbau | Für Menschen lesbar? |
|---|---|---|
| **XRechnung** | reines XML | nur mit Viewer |
| **ZUGFeRD** (ab Version 2.0.1, ohne die Profile MINIMUM und BASIC-WL) | PDF mit eingebettetem XML; technisch identisch mit dem französischen Factur-X | ja |

Bei hybriden Formaten ist der **XML-Teil der führende**. Für die Pipeline heißt das: Anhänge zuerst auf XML prüfen, gegen die Norm validieren und die Daten direkt übernehmen. OCR und Sprachmodell braucht es nur für Rechnungen, die noch als Papier oder einfaches PDF kommen — und für Vorschläge zur Kontierung.

Gemischte Eingänge bleiben vorerst Alltag. Ab dem 1. Januar 2027 müssen Unternehmen mit mehr als 800.000 Euro Gesamtumsatz im Vorjahr E-Rechnungen ausstellen, ab 2028 enden die Übergangsregeln; gesetzliche Ausnahmen wie Kleinbetragsrechnungen bleiben bestehen ([DIHK](https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/e-rechnung-2027-endet-fuer-groessere-betriebe-die-allgemeine-uebergangsfrist--194590)). Für Leistungen aus 2025 und 2026 hat das Bundesfinanzministerium im Dezember 2026 zugelassen, dass sonstige Rechnungen noch bis zum 30. Juni 2027 ausgestellt werden ([Ebner Stolz](https://www.ebnerstolz.de/de/unser-angebot/leistungen/steuerberatung/umsatzsteuer/e-rechnung-nachlauffrist-2027-vorsteuerabzug-117134.html)).

Zwei technische Konsequenzen:

- **Fehlermeldungen nicht automatisch ablehnen:** Eine negative technische Validierung bedeutet laut Bundesfinanzministerium nicht zwangsläufig, dass der Vorsteuerabzug ausgeschlossen ist ([IHK Köln](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/steuern/bmf-schreiben-zur-e-rechnung-vom-15-10-2025-6774012)). Validierungsfehler gehören deshalb in eine Prüfliste für die Buchhaltung, nicht in eine automatische Rücksendung.
- **Original unverändert aufbewahren:** Der strukturierte Teil einer E-Rechnung muss unveränderbar aufbewahrt werden, Rechnungen acht Jahre. Was die Pipeline daraus extrahiert, ist eine Kopie — das Original bleibt das Beweisstück.

## Was gilt beim Scannen von Papierpost?

Papier verschwindet nicht von heute auf morgen. Wer scannt und die Originale vernichten will, bewegt sich in einem klaren Rahmen:

- **Abgabenordnung:** Unterlagen dürfen als Wiedergabe auf einem Bild- oder Datenträger aufbewahrt werden, wenn die Wiedergabe mit dem Original bildlich und inhaltlich übereinstimmt ([§ 147 Abs. 2 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)). Die Fristen nach § 147 Abs. 3 AO: zehn Jahre für Bücher und Jahresabschlüsse, acht Jahre für Buchungsbelege, sechs Jahre für sonstige steuerlich relevante Unterlagen.
- **GoBD:** Die Grundsätze des BMF verlangen unter anderem Unveränderbarkeit, Nachvollziehbarkeit und eine **Verfahrensdokumentation**, die beschreibt, wie Dokumente eingehen, erfasst, verarbeitet und aufbewahrt werden. Ein KI-gestützter Posteingang gehört dort hinein — mit seinen Prüfschritten.
- **BSI TR-03138 (TR-RESISCAN):** Die [Technische Richtlinie des BSI zum ersetzenden Scannen](https://www.bsi.bund.de/EN/Themen/Oeffentliche-Verwaltung/Moderner-Staat/Ersetzendes-ScannenTR-Resiscan/ersetzendes-scannentr-resiscan_node.html) bündelt die technischen und organisatorischen Sicherheitsmaßnahmen entlang des Scanprozesses, aktuell in Version 1.5. Eine Zertifizierung ist nicht vorgeschrieben, die Richtlinie ist aber ein guter Maßstab — etwa für den Transfervermerk, der den Medienbruch dokumentiert.

Technisch folgt daraus: Der Scan wird unverändert archiviert (mit Hashwert), OCR-Text und extrahierte Daten werden getrennt davon gespeichert. So lässt sich jederzeit zeigen, was eingegangen ist und was die Maschine daraus gemacht hat.

## Wie sieht die technische Pipeline aus?

| Schritt | Was passiert | Worauf es ankommt |
|---|---|---|
| **1. Eingang** | Alle Kanäle schreiben in eine gemeinsame Warteschlange: Scanner, E-Mail (IMAP oder Microsoft Graph), Export der eBO-Software, Portalabrufe | Original unverändert speichern, Hashwert und Eingangszeitpunkt festhalten |
| **2. Vorverarbeitung** | Dateityp erkennen, Anhänge trennen, eingebettetes XML finden, Virenscan, Signaturen prüfen | Mehrseitige Scans mit mehreren Dokumenten auftrennen |
| **3. Texterkennung (OCR)** | nur für Bilder und PDFs ohne Textebene | Erkennungsqualität pro Seite messen; schlechte Scans früh aussortieren |
| **4. Klassifizierung** | Ein Sprachmodell ordnet die Dokumentart zu: Rechnung, Mahnung, Bescheid, Gerichtspost, Vertrag, Anfrage … | feste Liste von Klassen, immer mit der Klasse „unklar" |
| **5. Datenextraktion** | Das Modell füllt ein festes Schema: Absender, Datum, Aktenzeichen, Beträge, Bezug | strukturierte Ausgabe nach JSON Schema; jedes Feld mit Fundstelle im Dokument |
| **6. Plausibilitätsprüfung** | deterministische Regeln prüfen das Ergebnis | Schema gültig? IBAN-Prüfziffer, Summen, Abgleich mit Kunden- und Lieferantenstamm, Bestellung im ERP, Dubletten |
| **7. Routing** | Weiterleitung an ERP, DMS, Ticketsystem oder Fachabteilung | Regeln sind Konfiguration, nicht Prompt; nachvollziehbar und testbar |
| **8. Menschliche Prüfung** | Unsichere oder wichtige Fälle landen in einer Prüfliste | Schwellenwerte pro Klasse; Gerichts- und Behördenpost immer |
| **9. Protokoll** | Jede Entscheidung wird festgehalten | Modell- und Prompt-Version, Ergebnis, Prüfschritte, wer freigegeben hat |

Ein Beispiel für ein Extraktionsschema — das Modell darf nur diese Felder liefern, und „nicht gefunden" ist eine erlaubte Antwort:

```json
{
  "type": "object",
  "required": ["dokumentart", "absender", "fristhinweis", "fundstellen"],
  "properties": {
    "dokumentart": {
      "enum": ["rechnung", "mahnung", "bescheid", "gerichtspost", "vertrag", "anfrage", "sonstiges", "unklar"]
    },
    "absender": { "type": ["string", "null"] },
    "aktenzeichen": { "type": ["string", "null"] },
    "fristhinweis": { "type": "boolean" },
    "fundstellen": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "feld": { "type": "string" },
          "seite": { "type": "integer" },
          "zitat": { "type": "string" }
        }
      }
    }
  }
}
```

Das Feld `fristhinweis` markiert nur, dass im Dokument von einer Frist die Rede ist. Berechnet und eingetragen wird die Frist von einem Menschen.

### Wann prüft ein Mensch?

Ein einzelner Sicherheitswert reicht nicht. Die Sicherheit, die ein Sprachmodell selbst angibt, ist kein verlässliches Maß. Belastbarer ist eine Kombination aus Signalen:

- **Klasse:** Gerichtspost, Behördenbescheide, Kündigungen und alles mit Fristhinweis gehen immer an einen Menschen.
- **Prüfregeln:** Schlägt eine deterministische Prüfung fehl (Summe passt nicht, Lieferant unbekannt, IBAN geändert), entscheidet ein Mensch.
- **Qualität der Eingabe:** schlechte OCR-Werte, handschriftliche Teile, fehlende Pflichtfelder.
- **Übereinstimmung:** Wo zwei unabhängige Wege (z. B. XML und Text, oder zwei Auswertungen) zum selben Ergebnis kommen, steigt das Vertrauen.

Die Schwellenwerte werden nicht geschätzt, sondern am eigenen Testbestand festgelegt — und nachgeschärft, wenn die Prüfliste zeigt, wo die KI danebenliegt.

## Wo liegen die Risiken — und wie fängt man sie ab?

1. **Fehlklassifizierung.** Eine Mahnung, die als Werbung abgelegt wird, fällt erst auf, wenn es zu spät ist. Gegenmaßnahme: die Klasse „unklar" als legitimes Ergebnis, Fehlerquoten pro Klasse messen, und im Zweifel lieber einmal mehr an einen Menschen.
2. **Erfundene Felder.** Sprachmodelle füllen Lücken mit plausiblen Werten — eine Rechnungsnummer, die es nicht gibt, ein Datum aus dem falschen Absatz. Gegenmaßnahme: Fundstellenpflicht für jedes Feld, `null` statt Raten, und deterministische Prüfungen gegen Stammdaten.
3. **Fristen.** Bei Zustellungen über eBO oder ELSTER läuft die Frist ab einem festen Tag, unabhängig davon, ob jemand die Nachricht liest. Die Berechnung einer Frist darf deshalb **nie allein von einer KI abhängen**. Die KI markiert und priorisiert; ein Mensch prüft, berechnet und trägt ein — so wie bisher, nur früher und ohne Suchen.
4. **Prompt Injection.** Eingehende Dokumente sind Daten aus fremder Hand. Ein Brief kann Text enthalten, der sich an die KI richtet — die [OWASP-Liste der Risiken für LLM-Anwendungen](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) führt das als Risiko Nummer eins. Gegenmaßnahme: Die KI im Posteingang darf lesen, klassifizieren und Vorschläge machen, aber keine Zahlungen, Freigaben oder Antworten nach außen auslösen. Mehr dazu im Abschnitt [Herausforderungen KI-gestützter Prozesse](/de/artikel/qualifizierte-elektronische-signatur-sigg-eidas-vdg/#welche-herausforderungen-bringen-ki-gestutzte-prozesse) des Artikels zur qualifizierten Signatur.
5. **Datenschutz.** Eingangspost enthält personenbezogene Daten, oft auch besondere Kategorien wie Gesundheitsdaten. Ob und wie sie an ein Sprachmodell gehen dürfen, regeln DSGVO, Auftragsverarbeitung und Speicherort. Löschfristen müssen mit den Aufbewahrungsfristen zusammenpassen. Details im Artikel [DSGVO und KI-Anwendungen](/de/artikel/dsgvo-ki-anwendungen-datenschutz/); zur Einordnung nach der KI-Verordnung siehe [EU AI Act umsetzen](/de/artikel/eu-ai-act-umsetzen-ki-verordnung/).
6. **Ungetestete Annahmen.** Eine Demo mit zehn sauberen PDFs sagt nichts über den Alltag. Gegenmaßnahme: systematisch testen, bevor die Automatik Verantwortung übernimmt — siehe unten.

## Wie testet man einen KI-Posteingang?

Als ISTQB-zertifizierter Testautomatisierer behandle ich einen KI-Posteingang wie jedes andere System mit Risiko: mit einem Testkonzept, messbaren Kriterien und Regressionstests.

- **Testbestand aus echten Fällen:** pseudonymisierte Eingänge aus dem eigenen Betrieb — darunter schiefe Scans, Faxe, handschriftliche Notizen, mehrere Dokumente in einer Datei, englische und französische Schreiben, E-Rechnungen mit Validierungsfehlern.
- **Messen pro Klasse und pro Feld:** Wie oft stimmt die Dokumentart? Wie oft ist ein Betrag, ein Aktenzeichen, ein Datum richtig? Wie viele Fälle gehen an Menschen, und wie viele davon hätten es nicht müssen?
- **Grenzfälle gezielt testen:** Dokumente mit eingebetteten Anweisungen, Rechnungen mit geänderter Bankverbindung, Gerichtspost ohne XJustiz-Datensatz.
- **Regression bei jeder Änderung:** Ein neues Modell, ein geänderter Prompt, eine neue Klasse — jede Änderung läuft gegen den gesamten Testbestand, bevor sie in Betrieb geht.
- **Betrieb beobachten:** Korrekturen aus der Prüfliste fließen als neue Testfälle zurück.

Wie ein solcher Testbestand aufgebaut wird, beschreibt der Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Wie führen Sie ein digitales Postfach schrittweise ein?

1. **Bestandsaufnahme:** Welche Kanäle, welche Dokumentarten, welche Mengen, wer bearbeitet was heute? Oft zeigt sich: Ein großer Teil ist Routine, ein kleiner Teil ist kritisch.
2. **Prototyp mit echten Daten:** einige hundert pseudonymisierte Eingänge, ein erstes Schema, erste Messwerte — siehe [KI-Prototyp mit echten Daten](/de/artikel/ki-prototyp-mit-echten-daten/).
3. **Schattenbetrieb:** Die KI läuft mit, die Menschen arbeiten wie bisher. Verglichen wird, wo beide übereinstimmen und wo nicht.
4. **Vorschlagsmodus:** Die KI schlägt Klasse, Daten und Ziel vor; ein Mensch bestätigt mit einem Klick oder korrigiert.
5. **Automatik für klar abgegrenzte Fälle:** etwa gültige E-Rechnungen bekannter Lieferanten mit passender Bestellung. Alles andere bleibt im Vorschlagsmodus.

Die Anbindung an ERP, DMS und Ticketsystem beschreibt [KI-Integration in bestehende Systeme](/de/artikel/ki-integration-in-bestehende-systeme/), den stabilen Betrieb [KI in Produktion](/de/artikel/ki-in-produktion-deployment-und-betrieb/).

## Häufige Fragen

### Braucht unser Unternehmen ein eBO?

Für Anwälte, Notare, Steuerberater und Behörden gibt es eigene Postfächer mit gesetzlichen Pflichten. Ob ein Unternehmen ein eBO einrichtet, hängt davon ab, wie es mit Gerichten kommuniziert — das klären Sie mit Ihrer Rechtsberatung. Technisch gilt: Wer ein eBO nutzt, muss es zuverlässig und regelmäßig abrufen, weil Zustellungen auch ohne Öffnen wirksam werden können. Seit De-Mail weggefallen ist, sind eBO und Mein Justizpostfach die verbleibenden sicheren Wege für alle, die kein Berufspostfach haben.

### Kann die KI Fristen berechnen?

Sie kann Fristhinweise finden, Daten markieren und Eingänge nach Dringlichkeit sortieren. Die Berechnung und Eintragung einer Frist bleibt bei einem Menschen. Ein Fehler kostet hier mehr, als jede Automatisierung spart.

### Brauchen E-Rechnungen eine KI-Auswertung?

Nein. Eine E-Rechnung bringt ihre Daten strukturiert mit. Sie wird validiert und direkt übernommen. KI hilft bei Rechnungen, die noch als Papier oder einfaches PDF eingehen, und bei Vorschlägen für die Kontierung.

### Darf Eingangspost an ein Cloud-Sprachmodell gehen?

Das hängt von den Daten, dem Anbieter, dem Vertrag zur Auftragsverarbeitung und dem Speicherort ab. Für viele Abläufe sind Modelle mit EU-Hosting oder selbst betriebene Modelle möglich. Die Entscheidung gehört an den Anfang des Projekts, nicht ans Ende.

---

**Sie wollen Ihren Posteingang digitalisieren oder eBO, beBPo und E-Rechnung an Ihre Systeme anbinden?** Ich setze das als Freelancer technisch um — vom Eingang über Klassifizierung und Datenextraktion bis zum Routing in ERP und DMS, mit menschlicher Prüfung an den richtigen Stellen und Tests für die Grenzfälle. Mehr unter [Leistungen: Digitales Postfach](/de/leistungen/#digitales-postfach), oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt). Rechtliche Fragen klären Sie bitte mit Ihrer Rechtsberatung.
