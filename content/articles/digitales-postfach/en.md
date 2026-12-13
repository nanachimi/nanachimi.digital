---
title: "Digital mailbox and inbound mail with AI: classify, extract, route — including Germany's eBO and beBPo"
description: "Digital inbox with AI: classify inbound mail, extract data and route it — with e-invoices, Germany's eBO and beBPo mailboxes, GoBD and human review."
slug: digital-mailbox-inbound-mail-ai-ebo-bebpo
date: 2026-12-13
category: digitalisierung
tags: [digital mailbox, digital inbox, inbound mail, AI classification, data extraction, eBO, beBPo, e-invoicing, GoBD]
---

**A digital mailbox brings every inbound channel together in one place — scanned letters, e-mails, e-invoices, portals and German electronic legal mailboxes such as the eBO or beBPo — uses AI to recognise what each item is about, extracts the key data and routes every document to the right place.** The AI prepares; deterministic checks and people decide wherever mistakes are expensive — above all for deadlines in mail from courts and public authorities.

This article is written for business and IT leads who want to digitise or automate their inbound mail. It describes the technical implementation in Germany and is not legal advice.

## What is a digital mailbox?

It is not a single product but a workflow: every inbound item, whatever the channel, lands in a shared intake queue, is recognised, enriched and routed. The channels differ widely — and so does the amount of AI you actually need.

| Channel | Examples | Format | What processing has to do |
|---|---|---|---|
| **Paper mail** | letters, official notices, delivery notes | scan (image or PDF) | text recognition (OCR), identify document type, extract data |
| **E-mail** | enquiries, orders, complaints | text plus attachments | split attachments, recognise the request, determine who is responsible |
| **E-invoice** | XRechnung, ZUGFeRD | structured XML | no OCR: validate and take over the data directly |
| **Portals and accounts** | supplier portals, Mein Unternehmenskonto (the German business account for public services) | download or API | automate retrieval, evaluate notifications |
| **Electronic legal mailboxes** | eBO, beBPo, beA | message with PDF and XML metadata | read metadata, flag deadlines, hand over to people |

The most important principle: **structured data first.** Where an item already carries machine-readable data (e-invoice, XJustiz metadata), that data is read — the text is not interpreted by AI. Language models are used where only text or images are available.

## Which electronic mailboxes exist in German legal communication?

Electronic legal communication with German courts (elektronischer Rechtsverkehr, ERV) runs over the **EGVP** (Elektronisches Gerichts- und Verwaltungspostfach, the electronic court and administration mailbox), an infrastructure in operation since December 2004. The mailboxes communicate using the **OSCI** protocol; participants are identified and registered in a directory service (SAFE). Which routes count as **secure transmission routes** — meaning they need no qualified electronic signature — is set out in [§ 130a(4) ZPO](https://www.gesetze-im-internet.de/zpo/__130a.html) (German Code of Civil Procedure); the technical details are governed by the [ERVV](https://www.gesetze-im-internet.de/ervv/) (Ordinance on Electronic Legal Communication).

| Mailbox | For whom | Legal basis | Since |
|---|---|---|---|
| **beA** — special electronic mailbox for lawyers | lawyers | § 31a BRAO; § 130a(4) no. 1 ZPO | 2016 |
| **beN** — special electronic mailbox for notaries | notaries | § 78n BNotO; § 130a(4) no. 1 ZPO | 1 January 2018 |
| **beSt** — special electronic mailbox for tax advisers | tax advisers | § 86d StBerG; § 130a(4) no. 1 ZPO | 1 January 2023 |
| **beBPo** — special electronic mailbox for public authorities | public authorities and public-law bodies | §§ 6–9 ERVV; § 130a(4) no. 2 ZPO | 1 January 2018 |
| **eBO** — special electronic mailbox for citizens and organisations | citizens, companies, associations, court experts and other organisations | §§ 10–12 ERVV; § 130a(4) no. 3 ZPO | 1 January 2022 |
| **Mein Justizpostfach** ("my justice mailbox") | private individuals with a BundID account (the federal citizen account) | § 13 ERVV; § 130a(4) no. 4 ZPO (mailbox of a user account under the Online Access Act, OZG) | pilot operation since October 2023 |

Since 1 January 2022, lawyers and public authorities have had to file written submissions, applications and declarations with the courts electronically ([§ 130d ZPO](https://www.gesetze-im-internet.de/zpo/__130d.html)). For authorities, a secure transmission route — usually the beBPo — is therefore mandatory, not an extra.

**De-Mail** is no longer an option. The German law on developing and piloting an online procedure in civil courts (in force since 23 December 2025) removed it as a secure transmission route from the procedural codes, and the [De-Mail Act](https://www.gesetze-im-internet.de/de-mail-g/) expires at the end of 31 December 2026. Anyone who used De-Mail to communicate with courts needs another route — for organisations, this is usually the eBO.

### What does this mean technically for the eBO?

- **You need software:** using an eBO requires a software product; the German judiciary lists several paid products on [egvp.justiz.de](https://egvp.justiz.de/buerger_organisationen/index.php). The software sets up the mailbox and sends and retrieves messages. How messages can be handed over to a document management system (DMS) or line-of-business application depends on the product — make it part of the selection.
- **Identification:** individuals identify themselves most easily with the online function of the German ID card; organisations can use an electronic seal. Logging in requires an ID card, a signature card or a verifiable software certificate — so you need a concept for who in the company has access and how substitutes are handled.
- **Structured metadata:** messages from the courts contain a file `xjustiz_nachricht.xml` with metadata in the XJustiz standard, such as the case number and the court. The pipeline reads this data directly. The actual content — applications, orders, deadlines — is in the attached PDF.
- **Service takes effect without opening:** if a company has consented to electronic service — filing through a secure transmission route in a case already counts as consent — a document is deemed served under [§ 173(4) ZPO](https://www.gesetze-im-internet.de/zpo/__173.html) on the fourth day after the date stated in the automated acknowledgement of receipt. The deadline runs even if nobody opens the mailbox. Automated, monitored retrieval is therefore a technical must, not a nice-to-have.

### And mail from public authorities?

German public administration also increasingly serves documents electronically. The Online Access Act (OZG) defines user accounts with a mailbox — the citizen account for individuals and the organisation account for companies and authorities ([§ 2 OZG](https://www.gesetze-im-internet.de/ozg/__2.html)). For companies, this is in practice **Mein Unternehmenskonto**: authorities deliver notices and messages to its mailbox; access uses an ELSTER organisation certificate (ELSTER is the German tax administration's online portal). Tax administrative acts made available for retrieval are deemed notified on the fourth day after they were made available ([§ 122a AO](https://www.gesetze-im-internet.de/ao_1977/__122a.html), German Fiscal Code). Here too: retrieval and deadline tracking belong in the workflow, not in one person's calendar.

## Why does an e-invoice not need AI?

Since 1 January 2025, businesses in Germany have had to be able to receive e-invoices. An e-invoice is an invoice in a **structured electronic format** that complies with the European standard **EN 16931** — a plain PDF does not count. According to the [tax administration of North Rhine-Westphalia](https://www.finanzamt.nrw.de/steuerinfos/unternehmen/umsatzsteuer/ordnungsgemaesse-rechnungen), an e-mail mailbox is sufficient for receipt. Two formats are common:

| Format | Structure | Human-readable? |
|---|---|---|
| **XRechnung** | pure XML | only with a viewer |
| **ZUGFeRD** (version 2.0.1 or later, excluding the MINIMUM and BASIC-WL profiles) | PDF with embedded XML; technically identical to the French Factur-X | yes |

In hybrid formats, the **XML part is the leading one**. For the pipeline this means: check attachments for XML first, validate against the standard and take over the data directly. OCR and a language model are only needed for invoices that still arrive on paper or as plain PDFs — and for suggesting account assignments.

Mixed inbound mail will remain the norm for a while. From 1 January 2027, businesses with total turnover above EUR 800,000 in the previous year must issue e-invoices; in 2028 the transition rules end, while statutory exceptions such as small-amount invoices remain ([DIHK](https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/e-rechnung-2027-endet-fuer-groessere-betriebe-die-allgemeine-uebergangsfrist--194590), the Association of German Chambers of Commerce and Industry). For supplies made in 2025 and 2026, the Federal Ministry of Finance decided in December 2026 that other invoices may still be issued until 30 June 2027 ([Ebner Stolz](https://www.ebnerstolz.de/de/unser-angebot/leistungen/steuerberatung/umsatzsteuer/e-rechnung-nachlauffrist-2027-vorsteuerabzug-117134.html)).

Two technical consequences:

- **Do not reject on error messages alone:** according to the Federal Ministry of Finance, a failed technical validation does not necessarily rule out the input VAT deduction ([IHK Köln](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/steuern/bmf-schreiben-zur-e-rechnung-vom-15-10-2025-6774012)). Validation errors therefore belong on a review list for accounting, not in an automatic return to the sender.
- **Keep the original unchanged:** the structured part of an e-invoice must be stored so that it cannot be altered; invoices are kept for eight years. Whatever the pipeline extracts is a copy — the original remains the evidence.

## What applies when scanning paper mail?

Paper will not disappear overnight. Anyone who scans and wants to destroy the originals works within a clear framework:

- **German Fiscal Code:** documents may be kept as a reproduction on an image or data carrier if the reproduction matches the original visually and in content ([§ 147(2) AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)). Retention periods under § 147(3) AO: ten years for books and annual financial statements, eight years for accounting vouchers, six years for other tax-relevant documents.
- **GoBD:** these principles of the Federal Ministry of Finance for proper electronic bookkeeping require, among other things, immutability, traceability and a **procedural documentation** (Verfahrensdokumentation) describing how documents arrive and are captured, processed and stored. An AI-supported inbox belongs in it — including its review steps.
- **BSI TR-03138 (TR-RESISCAN):** the [technical guideline of the German Federal Office for Information Security on replacement scanning](https://www.bsi.bund.de/EN/Themen/Oeffentliche-Verwaltung/Moderner-Staat/Ersetzendes-ScannenTR-Resiscan/ersetzendes-scannentr-resiscan_node.html) brings together the technical and organisational security measures along the scanning process, currently in version 1.5. Certification is not mandatory, but the guideline is a good yardstick — for instance for the transfer note that documents the change of medium.

Technically, this means: the scan is archived unchanged (with a hash value); OCR text and extracted data are stored separately. That way you can always show what arrived and what the machine made of it.

## What does the technical pipeline look like?

| Step | What happens | What matters |
|---|---|---|
| **1. Intake** | All channels write to a shared queue: scanners, e-mail (IMAP or Microsoft Graph), export from the eBO software, portal retrieval | store the original unchanged, record hash value and time of receipt |
| **2. Pre-processing** | detect file type, split attachments, find embedded XML, virus scan, verify signatures | split multi-page scans that contain several documents |
| **3. Text recognition (OCR)** | only for images and PDFs without a text layer | measure recognition quality per page; sort out poor scans early |
| **4. Classification** | A language model assigns the document type: invoice, payment reminder, official notice, court mail, contract, enquiry … | fixed list of classes, always including "unclear" |
| **5. Data extraction** | The model fills a fixed schema: sender, date, case number, amounts, reference | structured output following a JSON Schema; every field with its location in the document |
| **6. Plausibility checks** | deterministic rules check the result | valid schema? IBAN check digits, totals, match against customer and supplier master data, purchase order in the ERP, duplicates |
| **7. Routing** | forwarding to ERP, DMS, ticket system or department | rules are configuration, not prompt; traceable and testable |
| **8. Human review** | uncertain or important cases go to a review list | thresholds per class; court and authority mail always |
| **9. Audit log** | every decision is recorded | model and prompt version, result, checks, who approved |

An example extraction schema — the model may only return these fields, and "not found" is an allowed answer:

```json
{
  "type": "object",
  "required": ["document_type", "sender", "deadline_mentioned", "evidence"],
  "properties": {
    "document_type": {
      "enum": ["invoice", "payment_reminder", "official_notice", "court_mail", "contract", "enquiry", "other", "unclear"]
    },
    "sender": { "type": ["string", "null"] },
    "case_number": { "type": ["string", "null"] },
    "deadline_mentioned": { "type": "boolean" },
    "evidence": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "field": { "type": "string" },
          "page": { "type": "integer" },
          "quote": { "type": "string" }
        }
      }
    }
  }
}
```

The `deadline_mentioned` field only flags that the document mentions a deadline. The deadline itself is calculated and recorded by a person.

### When does a person review?

A single confidence score is not enough. The confidence a language model reports about itself is not a reliable measure. A combination of signals is more robust:

- **Class:** court mail, official notices, terminations and anything with a deadline always go to a person.
- **Check rules:** if a deterministic check fails (totals do not add up, unknown supplier, changed IBAN), a person decides.
- **Input quality:** poor OCR scores, handwritten parts, missing mandatory fields.
- **Agreement:** where two independent paths (e.g. XML and text, or two separate evaluations) reach the same result, confidence increases.

Thresholds are not guessed; they are set on your own test set — and tightened when the review list shows where the AI gets things wrong.

## Where are the risks — and how do you contain them?

1. **Misclassification.** A payment reminder filed as advertising is noticed only when it is too late. Countermeasure: "unclear" as a legitimate result, error rates measured per class, and when in doubt, one more hand-off to a person.
2. **Hallucinated fields.** Language models fill gaps with plausible values — an invoice number that does not exist, a date from the wrong paragraph. Countermeasure: every field must cite its location, `null` instead of guessing, and deterministic checks against master data.
3. **Deadlines.** For service via eBO or ELSTER, the deadline runs from a fixed day, whether or not anyone reads the message. Calculating a deadline must therefore **never depend on AI alone**. The AI flags and prioritises; a person checks, calculates and records — as before, only earlier and without searching.
4. **Prompt injection.** Inbound documents are data from third parties. A letter can contain text addressed to the AI — the [OWASP list of risks for LLM applications](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) ranks this as risk number one. Countermeasure: the AI in the inbox may read, classify and suggest, but may not trigger payments, approvals or outgoing replies. More in the section [challenges of AI-supported processes](/en/articles/qualified-electronic-signature-sigg-eidas-vdg/#what-challenges-do-ai-supported-processes-bring) of the article on the qualified electronic signature.
5. **Data protection.** Inbound mail contains personal data, often including special categories such as health data. Whether and how it may be sent to a language model is governed by the GDPR, data processing agreements and storage location. Deletion periods must fit the retention periods. Details in the article [GDPR and AI applications](/en/articles/gdpr-ai-applications-data-protection/); for classification under the EU AI regulation, see [EU AI Act implementation guide](/en/articles/eu-ai-act-implementation-guide/).
6. **Untested assumptions.** A demo with ten clean PDFs says nothing about everyday reality. Countermeasure: test systematically before the automation takes on responsibility — see below.

## How do you test an AI inbox?

As an ISTQB-certified test automation engineer, I treat an AI inbox like any other system that carries risk: with a test concept, measurable criteria and regression tests.

- **Test set from real cases:** pseudonymised inbound items from your own business — including skewed scans, faxes, handwritten notes, several documents in one file, letters in English and French, e-invoices with validation errors.
- **Measure per class and per field:** How often is the document type right? How often is an amount, a case number, a date correct? How many items go to people, and how many of those need not have?
- **Target edge cases:** documents with embedded instructions, invoices with changed bank details, court mail without an XJustiz data set.
- **Regression on every change:** a new model, a changed prompt, a new class — every change runs against the full test set before it goes live.
- **Monitor operations:** corrections from the review list flow back as new test cases.

How to build such a test set is described in the article [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/).

## How do you introduce a digital mailbox step by step?

1. **Inventory:** Which channels, which document types, which volumes, who handles what today? It often turns out that most of it is routine and a small part is critical.
2. **Prototype with real data:** a few hundred pseudonymised items, a first schema, first measurements — see [AI prototype with real data](/en/articles/ai-prototype-with-real-data/).
3. **Shadow mode:** the AI runs alongside while people work as before. You compare where both agree and where they do not.
4. **Suggestion mode:** the AI suggests class, data and destination; a person confirms with one click or corrects.
5. **Automation for clearly defined cases:** for example valid e-invoices from known suppliers with a matching purchase order. Everything else stays in suggestion mode.

Connecting to ERP, DMS and ticket systems is covered in [integrating AI into existing systems](/en/articles/integrating-ai-into-existing-systems/), stable operations in [AI in production](/en/articles/ai-in-production-deployment-and-operations/).

## Frequently asked questions

### Does our company need an eBO?

Lawyers, notaries, tax advisers and public authorities have their own mailboxes with statutory obligations. Whether a company sets up an eBO depends on how it communicates with courts — please clarify this with your legal counsel. Technically: anyone using an eBO must retrieve it reliably and regularly, because service can take effect without the message being opened. Since De-Mail was dropped, the eBO and Mein Justizpostfach are the remaining secure routes for everyone without a professional mailbox.

### Can the AI calculate deadlines?

It can find references to deadlines, highlight dates and sort items by urgency. Calculating and recording a deadline stays with a person. A mistake here costs more than any automation saves.

### Do e-invoices need AI processing?

No. An e-invoice carries its data in structured form. It is validated and taken over directly. AI helps with invoices that still arrive on paper or as plain PDFs, and with suggesting account assignments.

### May inbound mail be sent to a cloud language model?

That depends on the data, the provider, the data processing agreement and the storage location. For many workflows, models hosted in the EU or self-hosted models are an option. The decision belongs at the start of the project, not the end.

---

**Want to digitise your inbound mail or connect eBO, beBPo and e-invoicing to your systems?** I implement this technically as a freelancer — from intake through classification and data extraction to routing into ERP and DMS, with human review in the right places and tests for the edge cases. More under [Services: digital inbox](/en/forward-deployed-engineer/#digitales-postfach), or describe your project directly in the [project request form](/en/forward-deployed-engineer/#projekt). Please clarify legal questions with your legal counsel.
