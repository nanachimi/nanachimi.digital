---
title: "DSGVO für KI-Anwendungen: Privacy by Design für LLM-Systeme technisch umsetzen"
description: "DSGVO und KI technisch umgesetzt: Datenflüsse, Auftragsverarbeitung, EU-Hosting, Pseudonymisierung und Löschkonzepte für LLM, RAG und Logs."
slug: dsgvo-ki-anwendungen-datenschutz
date: 2026-12-13
category: technologie
tags: [DSGVO, Datenschutz, KI, LLM, Privacy by Design, Auftragsverarbeitung, Pseudonymisierung, RAG, Löschkonzept, Forward Deployed Engineer]
---

**Die DSGVO gilt für eine KI-Anwendung, sobald personenbezogene Daten in Prompts, Dokumenten, Suchindizes, Ausgaben oder Logs vorkommen — und das ist fast immer der Fall.** DSGVO-konform wird eine KI-Anwendung nicht durch eine Klausel im Vertrag, sondern durch ihre Architektur: bekannte Datenflüsse, Auftragsverarbeitung mit jedem Anbieter, ein geklärter Speicherort, Pseudonymisierung vor dem Modell und ein Löschkonzept, das auch Vektordatenbank, Caches und Logs erfasst.

Einen kurzen Überblick gibt der Abschnitt zum Datenschutz im Artikel [KI-Integration in bestehende Systeme](/de/artikel/ki-integration-in-bestehende-systeme/). Hier geht es tiefer: welche Artikel der DSGVO welche technischen Maßnahmen verlangen, wie Sie Daten aus einem RAG-Index wirklich löschen und wie Sie testen, ob die Schutzmaßnahmen greifen. Dieser Artikel beschreibt die technische Umsetzung. Er ersetzt weder Rechtsberatung noch Ihren Datenschutzbeauftragten — die rechtliche Bewertung gehört zu ihm, die Umsetzung wird mit ihm abgestimmt.

## Wann gilt die DSGVO für eine KI-Anwendung?

Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare Person beziehen (Art. 4 Nr. 1 [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). In einer typischen LLM-Anwendung tauchen sie an mehr Stellen auf, als man beim Entwurf denkt:

- **Eingaben:** Prompts, hochgeladene Dokumente, E-Mails und ihre Anhänge.
- **Wissensbasis:** Referenzdokumente, daraus geschnittene Textabschnitte (Chunks), ihre Embeddings und Metadaten in der Vektordatenbank.
- **Ausgaben:** Zusammenfassungen, Antwortentwürfe, Klassifizierungen — auch falsche Aussagen über Personen.
- **Betriebsdaten:** Logs, Traces, Caches, Gesprächsverläufe, Evaluierungsdatensätze, Backups.
- **Training und Fine-Tuning:** Daten, mit denen ein Modell angepasst wird.
- **Das Modell selbst:** Nach der [Stellungnahme 28/2024 des Europäischen Datenschutzausschusses (EDSA)](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) vom 18. Dezember 2024 ist ein mit personenbezogenen Daten trainiertes Modell nicht automatisch anonym; das wird im Einzelfall geprüft.

Wichtig ist der Unterschied zwischen **Pseudonymisierung** und **Anonymisierung**. Pseudonymisierte Daten — Namen ersetzt durch Kennungen, die Zuordnungstabelle getrennt aufbewahrt (Art. 4 Nr. 5) — bleiben für Sie personenbezogene Daten. Nur anonyme Daten fallen nicht unter die DSGVO (Erwägungsgrund 26). Der EuGH hat am 4. September 2025 (C-413/23 P, EDSB/SRB) entschieden, dass pseudonymisierte Daten für einen Empfänger, der die Personen mit vernünftigerweise einsetzbaren Mitteln nicht identifizieren kann, unter Umständen keine personenbezogenen Daten sind — für den Verantwortlichen, der den Schlüssel hat, bleiben sie es. Für die Architektur heißt das: Pseudonymisierung senkt das Risiko deutlich, ersetzt aber keine der übrigen Pflichten. Wie Sie echte Daten in einem Prototyp schützen, beschreibt der Artikel [KI-Prototyp mit echten Daten](/de/artikel/ki-prototyp-mit-echten-daten/).

## Welche DSGVO-Pflichten betreffen KI-Systeme — und wie setzt man sie technisch um?

| Artikel | Anforderung | Technische Umsetzung in der KI-Anwendung |
|---|---|---|
| **Art. 5 Abs. 1 lit. b** | Zweckbindung | Zweck pro Anwendungsfall festlegen; getrennte Indizes je Zweck statt eines Index für alles |
| **Art. 5 Abs. 1 lit. c** | Datenminimierung | nur benötigte Felder in den Prompt; Pseudonymisierung vor dem Modellaufruf |
| **Art. 5 Abs. 1 lit. d** | Richtigkeit | Antworten mit Quellenangabe; menschliche Prüfung; Korrektur in der Wissensbasis statt im Modell |
| **Art. 5 Abs. 1 lit. e** | Speicherbegrenzung | Löschfristen für Index, Verläufe, Caches und Logs; automatische Löschung |
| **Art. 6** | Rechtsgrundlage | bewertet der Datenschutzbeauftragte; technisch: Verarbeitung pro Zweck abgrenzbar und abschaltbar |
| **Art. 9** | besondere Kategorien (z. B. Gesundheit) | erkennen und ausfiltern oder gesondert schützen; eigene Freigabe |
| **Art. 13, 14** | Transparenz | Datenschutzhinweise nennen KI-Verarbeitung und Empfänger; Hinweis in der Oberfläche |
| **Art. 15–17** | Auskunft, Berichtigung, Löschung | alle Speicherorte pro Person auffindbar; Löschung über alle Stufen hinweg |
| **Art. 22** | keine ausschließlich automatisierte Entscheidung mit Rechtswirkung | KI schlägt vor, ein Mensch entscheidet mit echtem Spielraum |
| **Art. 25** | Datenschutz durch Technikgestaltung und Voreinstellungen | Training durch den Anbieter aus, Verlauf aus, kurze Fristen — ab Werk |
| **Art. 28** | Auftragsverarbeitung | AVV mit Modellanbieter, Hoster, Vektordatenbank-Dienst; Unterauftragnehmer prüfen |
| **Art. 30** | Verzeichnis von Verarbeitungstätigkeiten | aus der Datenflusskarte ableiten |
| **Art. 32** | Sicherheit der Verarbeitung | Verschlüsselung, Zugriffsrechte, Pseudonymisierung, regelmäßige Tests der Maßnahmen |
| **Art. 35** | Datenschutz-Folgenabschätzung (DSFA) | Schwellwertprüfung; Datenflusskarte und Testergebnisse als Grundlage |
| **Art. 44 ff.** | Übermittlung in Drittländer | Speicher- und Verarbeitungsort jedes Dienstes kennen; Transfermechanismus dokumentieren |

## Datenflüsse zuerst: Wie sieht eine Datenflusskarte für KI aus?

Verzeichnis, AVV, DSFA und Löschkonzept beruhen auf einer Frage: Wo fließen welche Daten hin? Eine Datenflusskarte folgt dem Weg einer Anfrage:

1. **Quelle:** Postfach, DMS, ERP, Formular.
2. **Vorverarbeitung:** Textextraktion, OCR, Zerlegen in Chunks.
3. **Schutzschicht:** Erkennen und Ersetzen personenbezogener Daten.
4. **Retrieval:** Suche in der Vektordatenbank, gefiltert nach Rechten.
5. **Prompt-Aufbau und Modellaufruf:** Welches Modell, bei welchem Anbieter, in welcher Region?
6. **Ausgabe und Freigabe:** Wer sieht das Ergebnis, wer gibt es frei?
7. **Zielsystem:** Wohin wird das Ergebnis geschrieben?
8. **Nebenpfade:** Logs, Traces, Caches, Monitoring, Evaluierung, Backups — und die Speicherung beim Anbieter.

Für jede Station halten Sie Datenkategorien, Speicherort, Frist, Zugriff, Dienstleister und Land fest. Die Nebenpfade sind die häufigste Lücke: Der Prompt wird pseudonymisiert, landet aber im Klartext im Tracing-Tool.

## Auftragsverarbeitung: Was gehört in den Vertrag mit dem Modellanbieter?

Nutzt ein Unternehmen die KI-Anwendung eines externen Anbieters für eigene Zwecke, liegt nach der [Orientierungshilfe „Künstliche Intelligenz und Datenschutz“](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf) der Datenschutzkonferenz (DSK) häufig eine Auftragsverarbeitung nach Art. 28 DSGVO vor. Der Vertrag muss die Inhalte aus Art. 28 Abs. 3 regeln, unter anderem Weisungsbindung, Vertraulichkeit, Sicherheitsmaßnahmen, Unterstützung bei Betroffenenrechten, Löschung oder Rückgabe am Ende sowie Kontrollrechte. Weitere Auftragsverarbeiter dürfen nur mit Genehmigung eingesetzt werden (Art. 28 Abs. 2).

Für KI kommen Punkte hinzu, die Sie vertraglich **und** in der Konfiguration prüfen sollten:

- **Kein Training mit Ihren Daten:** Nutzt ein Anbieter Eingaben für eigene Zwecke, bestimmt er insoweit selbst über Zwecke und Mittel — dann ist er dafür nicht mehr bloß Auftragsverarbeiter (Art. 28 Abs. 10).
- **Speicherung beim Anbieter:** Viele Anbieter speichern Eingaben und Ausgaben eine Zeit lang, etwa zur Missbrauchserkennung. Wie lange, und ob sich das abschalten lässt, steht in den Vertragsbedingungen.
- **Region und Unterauftragnehmer:** Wo wird gerechnet, wo gespeichert, wer hat Supportzugriff?
- **Alle Dienste, nicht nur das Modell:** Auch Vektordatenbank, Hosting, OCR-Dienst und Monitoring sind oft Auftragsverarbeiter.

Was im Vertrag steht, muss sich in der Konfiguration wiederfinden: Region und Aufbewahrungsoptionen gehören versioniert in die Infrastruktur-Konfiguration, nicht in einen vergessenen Klick im Webportal.

## Drittlandtransfer: Was gilt für US-Anbieter und EU-Hosting?

Übermittlungen in Länder außerhalb des EWR brauchen eine Grundlage nach Kapitel V der DSGVO (Art. 44 ff.):

- **Angemessenheitsbeschluss (Art. 45):** Für die USA gilt der [Durchführungsbeschluss (EU) 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj) vom 10. Juli 2023 zum EU-US Data Privacy Framework (DPF) — aber nur für US-Unternehmen, die unter dem DPF zertifiziert sind. Das Gericht der EU hat die Klage dagegen am 3. September 2025 abgewiesen (T-553/23, Latombe/Kommission). Der Kläger hat am 31. Oktober 2025 [Rechtsmittel beim EuGH](https://eur-lex.europa.eu/eli/C/2025/6610/oj) eingelegt (C-703/25 P); Stand Dezember 2026 ist das Verfahren anhängig.
- **Standardvertragsklauseln (Art. 46):** die Klauseln aus dem [Durchführungsbeschluss (EU) 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj), ergänzt um eine Bewertung der Rechtslage im Zielland.

Technisch gibt es drei Wege, das Risiko zu begrenzen:

| Option | Drittlandbezug | Worauf achten |
|---|---|---|
| **Modell-API mit EU-Datenresidenz** | geringer, aber nicht null | gilt oft nur für bestimmte Endpunkte und Kundengruppen; Supportzugriff, Unterauftragnehmer und Sitz des Anbieters prüfen |
| **Modell über die EU-Region einer Cloud-Plattform** | abhängig vom Plattformvertrag | Region fest konfigurieren; Sitz des Anbieters in die Bewertung einbeziehen (z. B. US-CLOUD-Act) |
| **Offenes Modell selbst betrieben** (EU-Rechenzentrum oder eigene Server) | kein Transfer an einen Modellanbieter | Betrieb, Updates, GPU-Kapazität und Sicherheit liegen bei Ihnen |

Ein Grundsatz aus der Architektur hilft hier unabhängig vom Ausgang des Latombe-Verfahrens: Kapseln Sie den Modellaufruf hinter einer eigenen Schnittstelle. Dann ist ein Wechsel des Anbieters oder der Region eine Konfigurationsänderung mit Regressionstest — kein Umbau.

## Pseudonymisierung und Redaktion: Was bekommt das Modell überhaupt zu sehen?

Die wirksamste Datenminimierung ist, Daten gar nicht erst in den Prompt zu übernehmen: Ein Klassifizierer für Eingangspost braucht selten die Kontonummer. Danach kommt die Pseudonymisierung, die Art. 32 Abs. 1 lit. a DSGVO ausdrücklich als Schutzmaßnahme nennt:

1. **Erkennen:** feste Muster (E-Mail, Telefonnummer, IBAN) per Regeln; Namen, Orte und Organisationen per Named-Entity-Erkennung.
2. **Ersetzen:** durch stabile Platzhalter wie `[PERSON_1]`, damit das Modell Bezüge noch versteht.
3. **Zuordnung getrennt halten:** Die Tabelle Platzhalter → Klartext bleibt in Ihrem System, verschlüsselt, mit dem Vorgang verknüpft und mit ihm gelöscht.
4. **Zurücksetzen:** Nach der Antwort werden die Platzhalter für den berechtigten Nutzer wieder ersetzt.

```python
import re

MUSTER = {
    "EMAIL": re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"),
    "IBAN": re.compile(r"\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b"),
}

def pseudonymisieren(text: str) -> tuple[str, dict[str, str]]:
    zuordnung: dict[str, str] = {}
    for typ, muster in MUSTER.items():
        for i, treffer in enumerate(dict.fromkeys(muster.findall(text)), start=1):
            platzhalter = f"[{typ}_{i}]"
            zuordnung[platzhalter] = treffer
            text = text.replace(treffer, platzhalter)
    # Namen, Adressen, Orte: zusätzlich Named-Entity-Erkennung
    return text, zuordnung
```

Die Grenzen sollten Sie kennen: Freitext enthält indirekte Merkmale („die einzige Hebamme in Kehl“), OCR verfälscht Muster, Anhänge und Tabellen werden übersehen. Pseudonymisierung ist deshalb eine Schutzschicht, kein Freibrief. Der EDSA hat dazu [Leitlinien 01/2025 zur Pseudonymisierung](https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en) (16. Januar 2025, Fassung zur öffentlichen Konsultation) veröffentlicht.

## Löschkonzept: Wie löscht man Daten aus Vektorindex, Caches und Logs?

Hier unterscheidet sich RAG deutlich vom Training. Die DSK hält in ihrer [Orientierungshilfe zu generativen KI-Systemen mit RAG-Methode](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/publikationen/DSK/orientierungshilfen/2025-DSK-OH_RAG.pdf) (Version 1.0, Oktober 2025) fest: Einträge in der Vektordatenbank und Referenzdokumente sind direkt adressierbar und damit gezielt löschbar; klassische Löschmechanismen nach Aufbewahrungsfristen lassen sich nutzen. Die Probleme bei der Löschung im Sprachmodell selbst bleiben dagegen bestehen. Und: Ein Filter, der unerwünschte Ausgaben unterdrückt, ist nach der DSK keine Löschung im Sinne von Art. 17.

Daraus folgen drei Konstruktionsregeln:

1. **Personenbezogenes Wissen gehört in die Wissensbasis, nicht ins Modell.** Fine-Tuning mit Kundendaten nur, wenn es wirklich nötig ist — einmal trainiert, ist es kaum zurückzuholen.
2. **Jeder Chunk trägt seine Herkunft.** Metadaten wie Quell-ID, Mandant, Zweck und Löschdatum machen Löschung und Auskunft erst möglich. Embeddings werden aus dem Text berechnet; behandeln Sie sie wie den Text selbst.
3. **Löschung folgt der Quelle.** Wird ein Dokument im Quellsystem gelöscht oder läuft seine Frist ab, löst ein Ereignis die Löschung in allen abgeleiteten Speichern aus.

| Speicherort | Typische Löschung |
|---|---|
| Referenzdokumente, Chunks, Embeddings | Löschung per Quell-ID, ausgelöst durch das Quellsystem oder die Frist |
| Semantischer Cache, Antwort-Cache | kurze Ablaufzeit (TTL); bei Löschung der Quelle mit invalidieren |
| Gesprächsverläufe | Frist pro Zweck; Nutzer können eigene Verläufe löschen |
| Logs und Traces | möglichst ohne Klartext; kurze Fristen für alles mit Inhalt |
| Evaluierungsdatensätze | pseudonymisiert oder synthetisch; Herkunft dokumentiert |
| Backups | Rotation mit fester Frist; dokumentiert, wann gelöschte Daten auch dort verschwunden sind |
| Speicherung beim Anbieter | vertraglich und in der Konfiguration geregelt (siehe AVV) |

## Zugriffsrechte, Verschlüsselung und Logging ohne Klartext

Ein Sprachmodell kann selbst nicht steuern, welcher Nutzer welche Information sehen darf — darauf weist auch die DSK in der RAG-Orientierungshilfe hin. Rechte- und Rollenkonzepte greifen deshalb in der Vektordatenbank und bei den Referenzdokumenten: Rechte werden aus dem Quellsystem übernommen und bei jeder Suche gefiltert. Wie das in der Integration aussieht, steht im Artikel [KI-Integration in bestehende Systeme](/de/artikel/ki-integration-in-bestehende-systeme/).

Dazu kommen die Grundlagen nach Art. 32: Verschlüsselung bei Übertragung und Speicherung, Zugangsdaten in einem Secret-Store, getrennte Mandanten. Für das Logging reichen meist Vorgangs-ID, Modellversion, Dauer, Token-Zahl und Quell-IDs. Wer vollständige Prompts zur Fehlersuche braucht, speichert sie pseudonymisiert, mit kurzer Frist und eingeschränktem Zugriff. Und weil Inhalte aus E-Mails oder Dokumenten versteckte Anweisungen enthalten können (Prompt Injection), darf eine KI keine Werkzeuge haben, mit denen sie Daten an beliebige Ziele schicken kann. Eine Datenpanne muss in der Regel binnen 72 Stunden der Aufsichtsbehörde gemeldet werden (Art. 33) — ohne gute Protokolle ist das kaum zu schaffen.

## Automatisierte Entscheidungen: Wo muss ein Mensch entscheiden?

Nach Art. 22 DSGVO dürfen Entscheidungen mit rechtlicher Wirkung oder ähnlich erheblicher Beeinträchtigung grundsätzlich nicht ausschließlich automatisiert fallen. Die DSK betont: Der entscheidende Mensch braucht einen tatsächlichen Entscheidungsspielraum; eine nur formelle Beteiligung reicht nicht, und Zeitdruck darf nicht dazu führen, dass KI-Ergebnisse ungeprüft übernommen werden. Der EuGH hat im SCHUFA-Urteil vom 7. Dezember 2023 (C-634/21) entschieden, dass schon ein automatisch berechneter Wert eine solche Entscheidung sein kann, wenn er für das Ergebnis maßgeblich ist.

Technisch heißt das: Die Oberfläche zeigt Quellen, der Mensch kann ohne Umweg abweichen, und jede Entscheidung wird mit Freigebendem protokolliert. Weicht nie jemand vom Vorschlag ab, ist das eher ein Warnsignal als ein Erfolg.

## Was sagen Aufsichtsbehörden und Gesetzgeber?

- **DSK, [„Künstliche Intelligenz und Datenschutz“](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf)** (6. Mai 2024, Version 1.0): Checkliste für Verantwortliche, die LLM-Anwendungen einsetzen — von Zweck und Rechtsgrundlage über Training und Eingabe-Historie (standardmäßig aus) bis zu betrieblichen Accounts und DSFA.
- **DSK, [Orientierungshilfe zu empfohlenen technischen und organisatorischen Maßnahmen bei der Entwicklung und beim Betrieb von KI-Systemen](https://datenschutzkonferenz-online.de/media/oh/DSK-OH_KI-Systeme.pdf)** (Juni 2025): für Hersteller und Entwickler, gegliedert nach Design, Entwicklung, Einführung und Betrieb.
- **DSK, Orientierungshilfe zu RAG-Systemen** (Oktober 2025): siehe Löschkonzept oben.
- **EDSA, Stellungnahme 28/2024** (18. Dezember 2024): Anonymität eines Modells wird im Einzelfall geprüft; für das berechtigte Interesse als Rechtsgrundlage gilt eine Prüfung in drei Schritten (Interesse, Erforderlichkeit, Abwägung); wurde ein Modell mit unrechtmäßig verarbeiteten Daten entwickelt, kann das die Rechtmäßigkeit des späteren Einsatzes berühren, sofern das Modell nicht anonymisiert wurde.
- **Digital Omnibus:** Die EU-Kommission hat am 19. November 2025 Änderungen an der DSGVO vorgeschlagen, unter anderem an der Definition personenbezogener Daten und zur Verarbeitung für KI. EDSA und EDSB haben im Februar 2026 [Stellung genommen](https://www.edpb.europa.eu/news/news/2026/digital-omnibus-edpb-and-edps-support-simplification-and-competitiveness-while_en) und von der Änderung der Definition abgeraten. Der Rat hat im Oktober 2026 seine Verhandlungsposition festgelegt; die Position des Europäischen Parlaments stand bei Redaktionsschluss noch aus. Geltendes Recht ist der Vorschlag nicht — planen Sie mit der DSGVO, wie sie heute gilt.
- **EU AI Act:** Die [KI-Verordnung (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) lässt die DSGVO unberührt (Art. 2 Abs. 7). Beide gelten nebeneinander; Dokumentation, Protokollierung und menschliche Aufsicht lassen sich gemeinsam bauen. Mehr dazu im Artikel [EU AI Act umsetzen](/de/artikel/eu-ai-act-umsetzen-ki-verordnung/).

## Checkliste für das Gespräch mit Ihrem Datenschutzbeauftragten

Bringen Sie zum ersten Termin Unterlagen mit, die sich prüfen lassen:

1. **Zweck und Anwendungsfall** in zwei Sätzen, mit Abgrenzung, was die KI nicht tut.
2. **Datenkategorien**, ausdrücklich auch besondere Kategorien nach Art. 9 und Beschäftigtendaten.
3. **Datenflusskarte** mit allen Stationen und Nebenpfaden.
4. **Rollen:** Verantwortlicher, Auftragsverarbeiter, Unterauftragnehmer — mit Liste der Dienste.
5. **Drittlandbezug** jedes Dienstes und der vorgesehene Transfermechanismus.
6. **Anbietereinstellungen:** Training, Speicherdauer, Region — mit Nachweis aus der Konfiguration.
7. **Schwellwertprüfung zur DSFA**, abgeglichen mit der DSFA-Muss-Liste der Aufsichtsbehörden.
8. **Technische und organisatorische Maßnahmen** (Art. 32), inklusive Pseudonymisierung und Zugriffsrechten.
9. **Löschkonzept** mit Fristen für jeden Speicherort.
10. **Prozess für Betroffenenrechte:** Wie werden Auskunft und Löschung über alle Speicher hinweg erfüllt?
11. **Transparenztexte** für Datenschutzhinweise und Oberfläche; **menschliche Entscheidung**, wo Art. 22 berührt sein kann.
12. **Beschäftigtenvertretung** einbinden, wenn die Anwendung Beschäftigte betrifft — so empfiehlt es auch die DSK.

## Testen: Wie prüft man, ob der Datenschutz wirklich funktioniert?

Art. 32 Abs. 1 lit. d DSGVO verlangt ein Verfahren zur regelmäßigen Überprüfung, Bewertung und Evaluierung der Wirksamkeit der Maßnahmen. Für KI-Anwendungen heißt das: Datenschutz wird getestet wie jede andere Anforderung — automatisiert und in der Pipeline, nicht einmal vor dem Go-live.

- **Testdaten:** synthetische Daten für Entwicklung und CI; pseudonymisierte echte Stichproben nur in Abstimmung mit dem Datenschutzbeauftragten und mit dokumentierter Löschung.
- **Redaktion messen:** ein annotierter Testsatz mit bekannten personenbezogenen Daten. Entscheidend ist die Trefferquote (Recall): Jeder übersehene Name ist ein Leck, ein Platzhalter zu viel nur ein Schönheitsfehler.
- **Grenzfälle:** Namen, die auch Wörter sind („Herr Koch“, „Frau Weiß“), IBAN mit Leerzeichen, OCR-Fehler, Daten in Tabellen, Signaturen und Anhängen, mehrsprachige Texte.
- **Löschung nachweisen:** Dokument anlegen, indizieren, im Quellsystem löschen — dann prüfen, dass es aus Index, Cache, Suchergebnissen und Logs verschwunden ist.
- **Rechte prüfen:** Nutzer A darf über die Suche keine Dokumente von Nutzer B finden, auch nicht über geschickt formulierte Fragen.
- **Prompt Injection:** Testfälle, in denen ein Dokument die KI auffordert, Daten preiszugeben oder weiterzuleiten.

Als ISTQB-zertifizierter Testautomatisierer und mit Erfahrung in verteilten Systemen seit 2015 sehe ich hier den größten Hebel: Eine Datenschutzmaßnahme, die nicht getestet wird, ist eine Annahme. Wie solche Tests in eine Evaluierung von LLM-Anwendungen passen, beschreibt der Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

## Häufige Fragen

### Darf ich Kundendaten an ein Sprachmodell wie ChatGPT schicken?

Das hängt von Vertrag, Konfiguration und Rechtsgrundlage ab, nicht vom Modell: mindestens AVV, kein Training mit Ihren Daten, geklärte Speicherdauer und geregelter Drittlandtransfer. Private Konten von Beschäftigten sind dafür nicht geeignet; die DSK empfiehlt betriebliche Accounts.

### Reicht EU-Hosting für DSGVO-Konformität?

Nein. EU-Hosting löst die Frage des Drittlandtransfers ganz oder teilweise. Zweckbindung, Rechtsgrundlage, Löschung, Betroffenenrechte und Sicherheit bleiben eigene Pflichten.

### Brauche ich eine Datenschutz-Folgenabschätzung?

Oft ja. Nach Art. 35 ist sie erforderlich, wenn eine Verarbeitung voraussichtlich ein hohes Risiko für Betroffene hat; die DSK erwartet das beim Einsatz von KI-Anwendungen „vielfach“. Ob es bei Ihnen so ist, ergibt die Schwellwertprüfung mit Ihrem Datenschutzbeauftragten.

### Muss ich wegen des Digital Omnibus warten?

Nein. Der Vorschlag ist im Gesetzgebungsverfahren und nicht in Kraft. Eine Architektur mit bekannten Datenflüssen, Pseudonymisierung und Löschkonzept bleibt unter jeder absehbaren Fassung sinnvoll.

---

**Sie möchten eine KI-Anwendung DSGVO-konform aufbauen oder eine bestehende nachrüsten?** Ich setze Datenflüsse, Auftragsverarbeitung, EU-Hosting, Pseudonymisierung und Löschkonzepte als Freelancer technisch um — mit Tests, die zeigen, dass die Maßnahmen greifen, und abgestimmt mit Ihrem Datenschutzbeauftragten. Mehr unter [Leistungen: Datenschutz nach DSGVO](/de/leistungen/#dsgvo), oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt). Wie die Eingangspost mit KI datenschutzgerecht verarbeitet wird, zeigt der Artikel [Digitales Postfach](/de/artikel/digitales-postfach-eingangspost-ki-ebo-bebpo/).
