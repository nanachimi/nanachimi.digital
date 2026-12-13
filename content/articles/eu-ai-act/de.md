---
title: "EU AI Act umsetzen: die KI-Verordnung in der Praxis — Risikoklassen, Fristen, Transparenz und menschliche Aufsicht"
description: "EU AI Act technisch umsetzen: Rollen und Risikoklassen, Fristen nach dem Digital Omnibus, Transparenz, Protokollierung, menschliche Aufsicht und KI-Kompetenz."
slug: eu-ai-act-umsetzen-ki-verordnung
date: 2026-12-13
category: technologie
tags: [EU AI Act, KI-Verordnung, Risikoklassen, Hochrisiko-KI, Transparenzpflichten, menschliche Aufsicht, KI-Kompetenz, Digital Omnibus, KI-MIG, Forward Deployed Engineer]
---

**Den EU AI Act umzusetzen heißt für die meisten Unternehmen: jede KI-Anwendung erfassen, Rolle und Risikoklasse bestimmen und die daraus folgenden Pflichten technisch verankern — Transparenzhinweise, Kennzeichnung, Protokollierung, menschliche Aufsicht, Tests und KI-Kompetenz im Team.** Seit dem 2. August 2026 gilt die KI-Verordnung (AI Act) in weiten Teilen; die Pflichten für Hochrisiko-KI nach Anhang III greifen nach der Digital-Omnibus-Verordnung erst ab dem 2. Dezember 2027.

Dieser Artikel richtet sich an Unternehmen, die Anwendungen mit großen Sprachmodellen (LLM) einsetzen oder selbst bauen. Er beschreibt die technische Umsetzung, ergänzend zu Ihrer Rechtsberatung — er ersetzt sie nicht. Stand der Angaben: 13. Dezember 2026.

## Was regelt die KI-Verordnung (AI Act)?

Die [Verordnung (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/deu) gilt unmittelbar in allen EU-Staaten. Sie reguliert KI nach ihrem Risiko: Je größer der mögliche Schaden für Gesundheit, Sicherheit und Grundrechte, desto strenger die Pflichten.

Ein **KI-System** ist nach Art. 3 Nr. 1 ein maschinengestütztes System, das aus seinen Eingaben ableitet, wie es Ausgaben wie Vorhersagen, Inhalte, Empfehlungen oder Entscheidungen erzeugt. Praktisch jede LLM-Anwendung fällt darunter: der Chatbot auf der Website, der Assistent für die Eingangspost, die Wissenssuche im Intranet. Getrennt davon regelt die Verordnung **KI-Modelle mit allgemeinem Verwendungszweck** (General-Purpose AI, GPAI) — also die Sprachmodelle selbst.

Welche Pflichten Sie treffen, hängt an zwei Fragen: **Welche Rolle hat Ihr Unternehmen** und **welche Risikoklasse hat die Anwendung?**

## Welche Fristen gelten — und was hat der Digital Omnibus geändert?

| Datum | Was gilt |
|---|---|
| 1. August 2024 | Die KI-Verordnung tritt in Kraft |
| 2. Februar 2025 | Verbotene Praktiken (Art. 5) und KI-Kompetenz (Art. 4) |
| 2. August 2025 | Pflichten für GPAI-Modelle (Kapitel V), Governance, Sanktionen (Art. 99) |
| 27. Juli 2026 | Digital-Omnibus-Verordnung (EU) 2026/1744 in Kraft; u. a. Art. 4 neu gefasst |
| 29. Juli 2026 | Deutsches Durchführungsgesetz KI-MIG in Kraft |
| 2. August 2026 | Allgemeine Geltung, darunter die Transparenzpflichten nach Art. 50 |
| 2. Dezember 2026 | Neue Verbote (Art. 5 Abs. 1 Buchst. ba und bb); Ende der Übergangsfrist für die Kennzeichnung nach Art. 50 Abs. 2 bei generativen Systemen, die schon vor dem 2. August 2026 auf dem Markt waren |
| 2. August 2027 | GPAI-Modelle, die vor dem 2. August 2025 in Verkehr gebracht wurden, müssen die Pflichten erfüllen |
| 2. Dezember 2027 | Hochrisiko-KI nach Art. 6 Abs. 2 und Anhang III (u. a. Personal, Kredit, Bildung) |
| 2. August 2028 | Hochrisiko-KI nach Art. 6 Abs. 1 und Anhang I (KI in regulierten Produkten) |

### Was hat die Digital-Omnibus-Verordnung geändert?

Die EU-Kommission hat am 19. November 2025 vorgeschlagen, die Umsetzung des AI Act zu vereinfachen ([COM(2025) 836](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:52025PC0836)). Der Vorschlag ist inzwischen beschlossen: als [Verordnung (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu) vom 8. Juli 2026, veröffentlicht im Amtsblatt am 24. Juli 2026, in Kraft seit dem 27. Juli 2026. Für Unternehmen zählen vor allem diese Punkte:

- **Hochrisiko-Pflichten verschoben:** Anhang III ab 2. Dezember 2027 statt 2. August 2026, Anhang I ab 2. August 2028 statt 2. August 2027. Begründung: Harmonisierte Normen und Leitlinien lagen nicht rechtzeitig vor.
- **Bestandssysteme:** Hochrisiko-Systeme, die vor diesen Daten in Verkehr gebracht wurden, fallen nur dann unter die Pflichten, wenn ihr Design danach erheblich geändert wird. Systeme für Behörden müssen bis zum 2. August 2030 nachziehen.
- **KI-Kompetenz neu gefasst:** Anbieter und Betreiber müssen nun „Maßnahmen ergreifen, um die Entwicklung der KI-Kompetenz ihres Personals […] zu unterstützen“; ein bestimmtes Niveau müssen sie nicht garantieren. Der Kommissionsvorschlag wollte die Pflicht weitgehend auf Kommission und Mitgliedstaaten verlagern — beschlossen wurde, dass sie bei den Unternehmen bleibt.
- **Neue Verbote ab 2. Dezember 2026:** KI-Systeme, die ohne Einwilligung realistische intime Darstellungen identifizierbarer Personen erzeugen, sowie Systeme, die Darstellungen sexuellen Kindesmissbrauchs erzeugen.
- **Transparenz nicht verschoben:** Art. 50 gilt seit dem 2. August 2026. Nur Anbieter generativer Systeme, die schon vorher auf dem Markt waren, hatten für die maschinenlesbare Kennzeichnung bis zum 2. Dezember 2026 Zeit.
- **Erleichterungen für KMU und kleine Midcap-Unternehmen:** vereinfachte technische Dokumentation über ein Formular der Kommission, ein verhältnismäßiges Qualitätsmanagement und Rücksicht auf die wirtschaftliche Lage bei Bußgeldern.
- **Weniger Doppelarbeit:** Die Grundrechte-Folgenabschätzung darf auf die Datenschutz-Folgenabschätzung verweisen. Ein neuer Art. 4a regelt, wann besondere Kategorien personenbezogener Daten zur Erkennung und Korrektur von Verzerrungen (Bias) verarbeitet werden dürfen.

Kurz: Wer die Hochrisiko-Pflichten auf August 2026 geplant hatte, gewinnt Zeit. Verbote, KI-Kompetenz und Transparenzpflichten gelten aber bereits.

## Anbieter oder Betreiber: Welche Rolle hat Ihr Unternehmen?

| Rolle | Definition (Art. 3) | Typisches Beispiel |
|---|---|---|
| **Anbieter** (Provider) | Nr. 3: entwickelt ein KI-System oder lässt es entwickeln und bringt es unter eigenem Namen in Verkehr oder nimmt es in Betrieb | Softwarehaus mit KI-Produkt; Unternehmen mit selbst gebautem Assistenten |
| **Betreiber** (Deployer) | Nr. 4: verwendet ein KI-System in eigener Verantwortung, außer rein privat | Unternehmen, das einen KI-Assistenten im Kundenservice einsetzt |
| **Einführer** (Importer) | Nr. 6: in der EU ansässig, bringt ein KI-System eines Anbieters aus einem Drittstaat in Verkehr | Vertriebsgesellschaft für ein US-Produkt |
| **Händler** (Distributor) | Nr. 7: stellt ein KI-System in der Lieferkette bereit, ohne Anbieter oder Einführer zu sein | Reseller, Systemhaus |

Für LLM-Anwendungen heißt das in der Regel:

- **Sie nutzen ein fertiges Werkzeug** — etwa einen Chat-Assistenten oder einen Copilot in Ihrer Bürosoftware: Sie sind **Betreiber**.
- **Sie bauen auf einem Modell per API eine eigene Anwendung** und setzen sie unter Ihrem Namen ein, auch nur intern: Sie sind **Anbieter** dieses KI-Systems — „Inbetriebnahme“ umfasst nach Art. 3 Nr. 11 auch den Eigengebrauch — und zugleich Betreiber.
- **Der Hersteller des Sprachmodells** ist Anbieter des GPAI-Modells. Fine-Tuning macht Sie in der Regel nicht selbst zum Modellanbieter: Die [Leitlinien der Kommission](https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-general-purpose-ai-providers) nennen als Anhaltspunkt erst einen Rechenaufwand für die Änderung von mehr als einem Drittel des ursprünglichen Trainings.

### Wann werden Sie zum Anbieter eines Hochrisiko-Systems?

Art. 25 Abs. 1 nennt drei Fälle, in denen Betreiber, Händler oder Einführer die Pflichten eines Anbieters übernehmen:

1. Sie versehen ein Hochrisiko-System mit **Ihrem Namen oder Ihrer Marke**.
2. Sie nehmen an einem Hochrisiko-System eine **wesentliche Änderung** vor, und es bleibt hochriskant.
3. Sie **ändern die Zweckbestimmung** eines Systems — auch eines KI-Systems mit allgemeinem Verwendungszweck — so, dass es hochriskant wird.

Der dritte Fall ist bei LLMs der wichtigste. Wer einen allgemeinen Chat-Assistenten so einsetzt, dass er Bewerbungen vorsortiert, nutzt ihn für einen Zweck aus Anhang III — und trägt damit die Anbieterpflichten. Seit dem Digital Omnibus muss der ursprüngliche Anbieter dann mit Dokumentation, bekannten Grenzen und Testzugang helfen, es sei denn, er hat die Hochrisiko-Nutzung ausdrücklich ausgeschlossen.

## Welche Risikoklasse hat Ihre KI-Anwendung?

| Klasse | Grundlage | Beispiele | Folge |
|---|---|---|---|
| **Verboten** | Art. 5 | Manipulation, die Menschen erheblich schadet; Social Scoring; Emotionserkennung am Arbeitsplatz und in Bildungseinrichtungen (außer aus medizinischen oder Sicherheitsgründen); ungezieltes Auslesen von Gesichtsbildern; biometrische Kategorisierung nach sensiblen Merkmalen | verboten seit 2. Februar 2025 |
| **Hochrisiko** | Art. 6 mit Anhang I und III | Bewerberauswahl und Leistungsbewertung von Beschäftigten, Kreditwürdigkeit natürlicher Personen, Risiko und Preise in Lebens- und Krankenversicherung, Zugang zu Bildung, Prüfung öffentlicher Leistungen | Risikomanagement, Datenqualität, Dokumentation, Logs, menschliche Aufsicht, Konformitätsbewertung; ab 2. Dezember 2027 bzw. 2. August 2028 |
| **Transparenzpflichten** | Art. 50 | Chatbots, KI-generierte Texte, Bilder, Audio und Video, Deepfakes, Emotionserkennung | Hinweis- und Kennzeichnungspflichten seit 2. August 2026 |
| **Minimales Risiko** | — | Spamfilter, Übersetzung, interne Zusammenfassungen, Programmierassistent | keine besonderen Pflichten außer KI-Kompetenz (Art. 4) |
| **GPAI-Modelle** (eigene Spur) | Art. 51 ff. | die Sprachmodelle der Hersteller | technische Dokumentation, Urheberrechtsstrategie, Zusammenfassung der Trainingsdaten; zusätzliche Pflichten bei systemischem Risiko (vermutet bei mehr als 10²⁵ FLOP Trainingsaufwand) |

Die Klassen schließen sich nicht aus: Ein Hochrisiko-System, das mit Menschen spricht, muss zusätzlich die Transparenzpflichten erfüllen. Für die Anbieter von GPAI-Modellen gibt es seit dem 10. Juli 2025 einen freiwilligen [Verhaltenskodex (Code of Practice)](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai), den Kommission und KI-Gremium als geeignetes Mittel zum Nachweis anerkannt haben.

### Wann ist ein Anhang-III-System doch nicht hochriskant?

Art. 6 Abs. 3 macht eine Ausnahme, wenn ein System kein erhebliches Risiko birgt und das Ergebnis einer Entscheidung nicht wesentlich beeinflusst — etwa weil es nur eine eng begrenzte Verfahrensaufgabe erfüllt, das Ergebnis einer abgeschlossenen menschlichen Tätigkeit verbessert, Abweichungen von bisherigen Entscheidungsmustern erkennt, ohne die menschliche Bewertung zu ersetzen, oder eine vorbereitende Aufgabe übernimmt. **Profiling natürlicher Personen ist immer hochriskant.** Wer sich auf die Ausnahme beruft, muss die Bewertung als Anbieter dokumentieren und das System registrieren (Art. 6 Abs. 4, Art. 49 Abs. 2). Die Kommission hat dazu am 19. Mai 2026 [Leitlinien als Entwurf](https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems) mit Praxisbeispielen veröffentlicht.

### Typische LLM-Anwendungen — eine erste Einordnung

| Anwendung | Typische Einordnung | Was zu tun ist |
|---|---|---|
| Chatbot auf der Website für Kundenfragen | Transparenzpflicht (Art. 50 Abs. 1) | Hinweis, dass eine KI antwortet; Übergabe an einen Menschen |
| Wissensassistent (RAG) für interne Dokumente | minimales Risiko | KI-Kompetenz, Berechtigungen, Tests |
| Sortieren und Zusammenfassen der Eingangspost | meist minimales Risiko | prüfen, ob Ergebnisse über Personen entscheiden |
| Generierte Bilder, Audio oder Videos für Marketing | Transparenzpflicht (Art. 50 Abs. 2 und 4) | maschinenlesbare Kennzeichnung (Anbieter); Deepfakes offenlegen (Betreiber) |
| Vorsortieren oder Bewerten von Bewerbungen | **Hochrisiko** (Anhang III Nr. 4) | volle Hochrisiko-Pflichten ab 2. Dezember 2027 |
| Bonitätsbewertung von Privatkunden | **Hochrisiko** (Anhang III Nr. 5 Buchst. b) | zusätzlich Grundrechte-Folgenabschätzung |
| Emotionserkennung bei Beschäftigten | **verboten** (Art. 5 Abs. 1 Buchst. f) | nicht einsetzen |

Die Tabelle ist ein Startpunkt, keine Einzelfallprüfung. Entscheidend ist die konkrete Zweckbestimmung — wie bei der Eingangspost im [digitalen Postfach](/de/artikel/digitales-postfach-eingangspost-ki-ebo-bebpo/): Sortieren ist etwas anderes als über einen Antrag zu entscheiden.

## Was müssen Betreiber von Hochrisiko-KI tun?

Ab dem 2. Dezember 2027 (Anhang III) verlangt Art. 26 von Betreibern unter anderem:

- das System gemäß der **Betriebsanleitung** des Anbieters verwenden,
- die **menschliche Aufsicht** Personen übertragen, die die nötige Kompetenz, Ausbildung und Befugnis haben,
- soweit sie die Eingabedaten kontrollieren: für **relevante und hinreichend repräsentative** Daten sorgen,
- den Betrieb **überwachen**, bei Risiken den Anbieter und die Marktüberwachungsbehörde informieren und die Nutzung aussetzen; schwerwiegende Vorfälle sofort melden,
- die automatisch erzeugten **Logs mindestens sechs Monate** aufbewahren, soweit sie unter ihrer Kontrolle stehen,
- vor dem Einsatz am Arbeitsplatz **Arbeitnehmervertretung und Beschäftigte informieren**,
- Personen informieren, über die das System Entscheidungen trifft oder vorbereitet (Art. 26 Abs. 11).

Öffentliche Stellen, private Anbieter öffentlicher Dienste sowie Betreiber von Systemen zur Kreditwürdigkeitsprüfung und zur Risikobewertung in Lebens- und Krankenversicherungen müssen vorab eine **Grundrechte-Folgenabschätzung** durchführen (Art. 27). Wer von einer Entscheidung auf Grundlage eines Hochrisiko-Systems betroffen ist, hat ein **Recht auf Erläuterung** (Art. 86).

## Was verlangen die Artikel 12, 14 und 15 technisch?

Diese Anforderungen richten sich an Anbieter von Hochrisiko-Systemen. Sie sind aber auch für jede andere KI-Anwendung ein guter Maßstab:

- **Protokollierung (Art. 12):** Das System zeichnet Ereignisse über seine gesamte Lebensdauer automatisch auf, sodass sich sein Funktionieren nachvollziehen lässt. Anbieter bewahren die Logs mindestens sechs Monate auf (Art. 19), Betreiber ebenso (Art. 26 Abs. 6).
- **Menschliche Aufsicht (Art. 14):** Die Aufsichtspersonen müssen Fähigkeiten und Grenzen des Systems verstehen, sich des **Automatisierungsbias** bewusst bleiben — der Neigung, Ausgaben ungeprüft zu übernehmen —, Ausgaben richtig deuten, sie im Einzelfall verwerfen oder umkehren und das System über eine „Stopptaste“ oder ein ähnliches Verfahren sicher anhalten können.
- **Genauigkeit, Robustheit, Cybersicherheit (Art. 15):** angemessene und über den Lebenszyklus gleichbleibende Leistung, Widerstandsfähigkeit gegen Fehler und gegen Manipulation — ausdrücklich genannt sind Data Poisoning, Model Poisoning und Adversarial Examples. Bei LLM-Anwendungen gehört Prompt Injection in dieselbe Reihe.

## Wie setzen Sie den AI Act technisch um?

### 1. KI-Inventar anlegen

Ohne Überblick keine Einordnung. Ein KI-Register hält für jede Anwendung fest:

| Feld | Beispiel |
|---|---|
| Name, Zweck, verantwortliche Person | „Postfach-Assistent“, klassifiziert Eingangspost, Teamleitung Sachbearbeitung |
| Rolle | Anbieter (Eigenentwicklung) und Betreiber |
| Modell und Version | Modellname und feste Versionsnummer des Herstellers |
| Daten | Eingaben, personenbezogene Daten, Speicherort |
| Betroffene | Beschäftigte, Kunden, Bewerber |
| Risikoklasse mit Begründung | minimales Risiko; keine Entscheidung über Personen |
| Maßnahmen | Transparenzhinweis, Logs, Freigabeschritt, Testkatalog |
| Letzte Prüfung | Datum, Anlass |

Zum Inventar gehören auch eingekaufte Werkzeuge und KI-Funktionen in bestehender Software — dort entsteht oft die „Schatten-KI“.

### 2. Einordnung als Workflow, nicht als einmaliges Gutachten

Die Einordnung folgt immer denselben Fragen: Ist es ein KI-System? Welche Rolle haben wir? Fällt es unter Art. 5? Unter Anhang I oder III? Greift die Ausnahme nach Art. 6 Abs. 3? Welche Transparenzpflichten gelten? Das Ergebnis wird mit Begründung im Register gespeichert. Jede Änderung von Zweck, Modell oder Zielgruppe löst eine neue Prüfung aus — als Pflichtfeld im Change-Prozess, nicht als Erinnerung im Kalender.

### 3. Transparenz in der Oberfläche

Wer mit einer KI interagiert, muss das spätestens bei der ersten Interaktion klar erkennen können, und der Hinweis muss barrierefrei sein (Art. 50 Abs. 1 und 5). Praktisch: ein sichtbarer Hinweis im Chatfenster, eine erkennbare Absenderkennung bei KI-generierten E-Mails und ein einfacher Weg zu einem Menschen.

### 4. Ausgaben kennzeichnen

Anbieter generativer Systeme müssen Ausgaben **maschinenlesbar** als künstlich erzeugt kennzeichnen (Art. 50 Abs. 2) — etwa über Metadaten und Wasserzeichen. Betreiber müssen Deepfakes offenlegen und KI-generierte Texte, die die Öffentlichkeit über Angelegenheiten von öffentlichem Interesse informieren sollen, es sei denn, ein Mensch hat sie redaktionell geprüft und trägt die Verantwortung (Art. 50 Abs. 4). Praktische Hilfe bietet der am 10. Juni 2026 veröffentlichte freiwillige [Verhaltenskodex zur Kennzeichnung KI-generierter Inhalte](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content).

### 5. Protokollierung und Nachvollziehbarkeit

Jede Anfrage sollte sich vom Eingang bis zur Wirkung nachverfolgen lassen. Ein Logeintrag kann so aussehen:

```json
{
  "zeit": "2026-12-13T09:41:07Z",
  "system": "postfach-assistent",
  "version": { "app": "1.8.2", "modell": "<feste Modellversion>", "prompt": "klassifizierung-v14" },
  "anfrage_id": "c1f3…",
  "nutzer": "pseudonym:7a92…",
  "quellen": ["dok-4711"],
  "ausgabe_hash": "sha256:…",
  "entscheidung": { "art": "freigegeben", "durch": "pseudonym:51be…", "geaendert": true }
}
```

Damit ist belegbar, welche Version welchen Vorschlag gemacht hat und wer ihn freigegeben hat. Logs enthalten personenbezogene Daten: pseudonymisieren, Zugriff beschränken und Löschung nach Ablauf der Frist automatisieren.

### 6. Menschliche Aufsicht einbauen

Menschliche Aufsicht ist eine Funktion der Software, nicht nur eine Zeile in der Richtlinie:

- **Freigabeschritte** vor jeder Wirkung nach außen oder auf Personen — mit Quellen und Begründung neben dem Vorschlag.
- **Abweichen leicht machen:** Korrigieren oder Verwerfen darf nicht mehr Klicks kosten als Bestätigen; sonst entsteht Automatisierungsbias.
- **Stichproben** auch bei Fällen, die automatisch durchlaufen.
- **Abschalten** per Feature-Flag oder Rückfall auf den manuellen Ablauf, getestet und dokumentiert.

### 7. Evaluierung und Tests

Genauigkeit und Robustheit lassen sich nur mit Tests belegen: ein Golden Set aus echten Fällen, Metriken mit Schwellenwerten, Prüfung auf Verzerrungen zwischen Personengruppen, Angriffstests gegen Prompt Injection und eine Regression bei jedem Modell- oder Promptwechsel. Wie das konkret aussieht, beschreibt der Artikel [LLM-Evaluierung und Tests](/de/artikel/llm-evaluierung-und-tests/).

### 8. Dokumentation

Für Hochrisiko-Systeme verlangt Anhang IV eine umfassende technische Dokumentation, für KMU und kleine Midcap-Unternehmen in vereinfachter Form. Für alle anderen Systeme lohnt eine kurze Systembeschreibung: Zweck, Grenzen, Datenflüsse, Modellversionen, Testergebnisse, Aufsichtsmaßnahmen. Sie entsteht am besten im Repository, mit jeder Version aktualisiert.

### 9. Vorfälle erkennen und melden

Anbieter von Hochrisiko-Systemen müssen schwerwiegende Vorfälle melden — spätestens 15 Tage nach Kenntnis, in besonders schweren Fällen schneller (Art. 73). Betreiber informieren zuerst den Anbieter. Technisch braucht es dafür Monitoring mit Schwellenwerten, einen Meldeweg und ein Runbook. Mehr zum Betrieb im Artikel [KI in Produktion](/de/artikel/ki-in-produktion-deployment-und-betrieb/).

### 10. KI-Kompetenz im Team aufbauen

Art. 4 verlangt Maßnahmen, die zu Rolle und Einsatzkontext passen: Sachbearbeitung braucht anderes Wissen als Entwicklung oder Führung. Sinnvolle Inhalte sind Grenzen von Sprachmodellen, erfundene Antworten, Datenschutz, Prompt Injection und der Umgang mit Freigabeschritten. Die Bundesnetzagentur empfiehlt in ihren [Hinweisen zur KI-Kompetenz](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/KI/7_Kompetenz/start.html) (Juni 2025, vor der Neufassung), Maßnahmen zu dokumentieren; Zertifikate oder ein KI-Beauftragter sind nicht vorgeschrieben.

## Wer überwacht den AI Act in Deutschland?

Das [KI-Marktüberwachungs- und Innovationsförderungsgesetz (KI-MIG)](https://www.gesetze-im-internet.de/ki-mig/) vom 22. Juli 2026 (BGBl. 2026 I Nr. 223) ist seit dem 29. Juli 2026 in Kraft:

- **Bundesnetzagentur** als zentrale Marktüberwachungsbehörde (§ 2 Abs. 1), zentrale Anlaufstelle und Beschwerdestelle; dort entscheidet eine unabhängige **KI-Marktüberwachungskammer** über besonders sensible Hochrisiko-Bereiche wie Strafverfolgung, Migration und Justiz.
- **BaFin** für KI-Systeme in direktem Zusammenhang mit regulierten Finanztätigkeiten der von ihr beaufsichtigten Unternehmen.
- Die bestehenden **Produktaufsichtsbehörden** für KI in Produkten nach Anhang I, **Landesbehörden** für öffentliche Stellen der Länder.
- Die Bundesnetzagentur muss mindestens ein **KI-Reallabor** einrichten (§ 13); seit Juli 2025 betreibt sie zudem einen [KI-Service Desk](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2025/20250703_KI_ServiceDesk.html) mit Informationen für Unternehmen.

Die Bußgeldrahmen setzt die Verordnung selbst (Art. 99); es gilt jeweils der höhere Betrag, für KMU und kleine Midcap-Unternehmen der niedrigere:

| Verstoß | Höchstbetrag |
|---|---|
| Verbotene Praktiken (Art. 5) | 35 Mio. Euro oder 7 % des weltweiten Jahresumsatzes |
| Pflichten von Anbietern, Betreibern, Einführern, Händlern; Transparenz (Art. 50) | 15 Mio. Euro oder 3 % |
| Falsche oder unvollständige Angaben gegenüber Behörden | 7,5 Mio. Euro oder 1 % |
| Ergänzend nach § 15 KI-MIG, u. a. fehlende Grundrechte-Folgenabschätzung oder Erläuterung nach Art. 86 | bis 50.000 Euro |

## Wie hängen AI Act und DSGVO zusammen?

Die KI-Verordnung lässt die DSGVO unberührt (Art. 2 Abs. 7). Sobald personenbezogene Daten verarbeitet werden, gelten beide nebeneinander:

- Die Datenschutz-Folgenabschätzung nach Art. 35 DSGVO stützt sich auf die Informationen des Anbieters (Art. 26 Abs. 9); die Grundrechte-Folgenabschätzung darf auf sie verweisen.
- Ausschließlich automatisierte Entscheidungen mit rechtlicher Wirkung sind nach Art. 22 DSGVO nur eingeschränkt zulässig — ein weiterer Grund für echte Freigabeschritte.
- Logs und Testdaten sind personenbezogene Daten: Datenminimierung, Speicherort und Löschfristen gelten auch für sie.

Wie Sie KI-Anwendungen datenschutzkonform bauen, lesen Sie im Artikel [DSGVO und KI-Anwendungen](/de/artikel/dsgvo-ki-anwendungen-datenschutz/); eine kurze Übersicht steht im Abschnitt [Datenschutz und EU AI Act](/de/artikel/ki-in-produktion-deployment-und-betrieb/#datenschutz-und-eu-ai-act) des Artikels zu KI in Produktion.

## Warum Tests und menschliche Prüfung die beste Vorbereitung sind

Vieles im AI Act ist klassisches Qualitätsmanagement: belegen, dass ein System tut, was es soll, Grenzen kennen, Fehler bemerken, eingreifen können. Genau das leisten systematische Tests und gut gestaltete Freigabeschritte. Je mehr KI in Abläufe einzieht, desto wichtiger wird die menschliche Prüfung — nicht als Formalie, sondern als bewusst gebaute Kontrolle mit messbarer Wirkung.

Seit 2015 entwickle ich verteilte Systeme, unter anderem als Engineer bei SAP und als Consultant bei Accenture. Als ISTQB-zertifizierter Test Automation Engineer und Certified Kubernetes Application Developer (CKAD) baue ich KI-Anwendungen so, dass Testkatalog, Protokollierung und menschliche Aufsicht von Anfang an Teil der Architektur sind.

## Häufige Fragen

### Ist ein Chatbot auf meiner Website hochriskant?

In aller Regel nicht. Ein Chatbot, der Kundenfragen beantwortet, fällt unter die Transparenzpflicht nach Art. 50 Abs. 1: Nutzer müssen erkennen, dass sie mit einer KI sprechen. Hochriskant wird er erst, wenn er für einen Zweck aus Anhang III eingesetzt wird, etwa um über Bewerbungen oder Kredite zu entscheiden.

### Werden wir zum Anbieter, wenn wir ein Sprachmodell per API nutzen?

Wenn Sie daraus eine eigene Anwendung bauen und unter Ihrem Namen einsetzen: ja, Anbieter dieses KI-Systems — nicht des Modells. Für Anwendungen mit minimalem Risiko oder Transparenzpflicht sind die Anbieterpflichten überschaubar; umfangreich werden sie bei Hochrisiko-Systemen.

### Gilt der AI Act auch für kleine Unternehmen?

Ja, eine Größengrenze gibt es nicht. KMU und kleine Midcap-Unternehmen erhalten Erleichterungen, etwa eine vereinfachte technische Dokumentation und niedrigere Bußgeldobergrenzen. KI-Kompetenz und Transparenzpflichten gelten für alle.

### Ab wann gelten die Hochrisiko-Pflichten?

Nach der Digital-Omnibus-Verordnung ab dem 2. Dezember 2027 für Systeme nach Anhang III und ab dem 2. August 2028 für KI in Produkten nach Anhang I. Die Vorbereitung — Inventar, Einordnung, Logs, Tests — dauert erfahrungsgemäß länger als gedacht.

### Reicht eine Richtlinie zur KI-Nutzung im Team?

Als Anfang ja, als Umsetzung nein. Transparenzhinweise, Kennzeichnung, Protokollierung und Freigabeschritte müssen in der Software stehen und getestet sein. Eine Richtlinie beschreibt, was gelten soll — die Technik sorgt dafür, dass es gilt.

---

**Sie wollen Ihre KI-Anwendungen nach dem AI Act einordnen und die Pflichten technisch umsetzen?** Ich übernehme das als Freelancer: KI-Inventar, Einordnung nach Risikoklassen, Transparenzhinweise, Protokollierung, menschliche Aufsicht und Tests — ergänzend zu Ihrer Rechtsberatung. Mehr unter [Leistungen: EU AI Act umsetzen](/de/leistungen/#ai-act), oder beschreiben Sie Ihr Vorhaben direkt im [Projektformular](/de/leistungen/#projekt).
