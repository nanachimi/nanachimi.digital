---
title: "GDPR for AI applications: implementing privacy by design in LLM systems"
description: "GDPR and AI in practice: data flows, processing agreements, EU hosting, pseudonymisation and deletion for LLMs, RAG indexes and logs."
slug: gdpr-ai-applications-data-protection
date: 2026-12-13
category: technologie
tags: [GDPR, data protection, AI, LLM, privacy by design, data processing agreement, pseudonymisation, RAG, data deletion, Forward Deployed Engineer]
---

**The GDPR applies to an AI application as soon as personal data appears in prompts, documents, search indexes, outputs or logs — which is almost always the case.** An AI application does not become compliant through a clause in a contract but through its architecture: known data flows, a processing agreement with every provider, a settled data location, pseudonymisation before the model and a deletion concept that also covers the vector database, caches and logs.

The data protection section of the article [Integrating AI into existing systems](/en/articles/integrating-ai-into-existing-systems/) gives a short overview. This article goes deeper: which GDPR articles call for which technical measures, how to actually delete data from a RAG index and how to test that the safeguards work. It describes technical implementation. It does not replace legal advice or your data protection officer (DPO): the legal assessment belongs to them, and the implementation is agreed with them.

## When does the GDPR apply to an AI application?

Personal data is any information relating to an identified or identifiable person (Art. 4(1) [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). In a typical LLM application it shows up in more places than most designs anticipate:

- **Inputs:** prompts, uploaded documents, e-mails and their attachments.
- **Knowledge base:** reference documents, the text segments (chunks) cut from them, their embeddings and metadata in the vector database.
- **Outputs:** summaries, draft replies, classifications — including incorrect statements about people.
- **Operational data:** logs, traces, caches, conversation histories, evaluation datasets, backups.
- **Training and fine-tuning:** data used to adapt a model.
- **The model itself:** according to [Opinion 28/2024 of the European Data Protection Board (EDPB)](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) of 18 December 2024, a model trained on personal data is not automatically anonymous; this is assessed case by case.

The difference between **pseudonymisation** and **anonymisation** matters. Pseudonymised data — names replaced by identifiers, the mapping table kept separately (Art. 4(5)) — remains personal data for you. Only anonymous data falls outside the GDPR (Recital 26). On 4 September 2025, the Court of Justice ruled (C-413/23 P, EDPS v SRB) that pseudonymised data may, in some cases, not be personal data for a recipient who cannot re-identify the people by means reasonably likely to be used — while it remains personal data for the controller holding the key. For the architecture this means: pseudonymisation clearly reduces risk, but it does not remove any other obligation. The article [AI prototype with real data](/en/articles/ai-prototype-with-real-data/) explains how to protect real data from the prototype stage on.

## Which GDPR obligations affect AI systems — and how are they implemented?

| Article | Requirement | Technical implementation in the AI application |
|---|---|---|
| **Art. 5(1)(b)** | Purpose limitation | purpose defined per use case; one index per purpose rather than one index for everything |
| **Art. 5(1)(c)** | Data minimisation | only the fields needed go into the prompt; pseudonymisation before the model call |
| **Art. 5(1)(d)** | Accuracy | answers with sources; human review; corrections in the knowledge base rather than in the model |
| **Art. 5(1)(e)** | Storage limitation | retention periods for index, histories, caches and logs; automated deletion |
| **Art. 6** | Legal basis | assessed by the DPO; technically: processing separable and switchable per purpose |
| **Art. 9** | Special categories (e.g. health) | detect and filter, or protect separately; dedicated approval |
| **Art. 13, 14** | Transparency | privacy notice names AI processing and recipients; notice in the user interface |
| **Art. 15–17** | Access, rectification, erasure | every storage location findable per person; erasure across all stages |
| **Art. 22** | No solely automated decision with legal effects | AI proposes, a human decides with real discretion |
| **Art. 25** | Data protection by design and by default | provider training off, history off, short retention — by default |
| **Art. 28** | Processors | DPA with the model provider, hosting provider, vector database service; check sub-processors |
| **Art. 30** | Records of processing activities | derived from the data flow map |
| **Art. 32** | Security of processing | encryption, access rights, pseudonymisation, regular testing of measures |
| **Art. 35** | Data protection impact assessment (DPIA) | screening; data flow map and test results as the basis |
| **Art. 44 ff.** | Transfers to third countries | know where each service stores and processes data; document the transfer mechanism |

## Data flows first: what does a data flow map for AI look like?

Records of processing, DPA, DPIA and deletion concept all rest on one question: which data goes where? A data flow map follows the path of a request:

1. **Source:** mailbox, document management system, ERP, form.
2. **Pre-processing:** text extraction, OCR, chunking.
3. **Protection layer:** detecting and replacing personal data.
4. **Retrieval:** search in the vector database, filtered by permissions.
5. **Prompt assembly and model call:** which model, at which provider, in which region?
6. **Output and approval:** who sees the result, who approves it?
7. **Target system:** where is the result written?
8. **Side paths:** logs, traces, caches, monitoring, evaluation, backups — and retention at the provider.

For each step, record data categories, storage location, retention period, access, service provider and country. Side paths are the most common gap: the prompt is pseudonymised, but ends up in plain text in the tracing tool.

## Processing agreements: what belongs in the contract with the model provider?

When an organisation uses an external provider's AI application for its own purposes, this is often processing on behalf of the controller under Art. 28 GDPR, according to the [guidance “Künstliche Intelligenz und Datenschutz”](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf) (AI and data protection) of the German Data Protection Conference (DSK). The contract must cover the points in Art. 28(3), including documented instructions, confidentiality, security measures, assistance with data subject rights, deletion or return at the end, and audits. Further processors may only be engaged with authorisation (Art. 28(2)).

AI adds points that you should check in the contract **and** in the configuration:

- **No training on your data:** a provider that uses inputs for its own purposes determines purposes and means itself — and for that processing it is no longer merely a processor (Art. 28(10)).
- **Retention at the provider:** many providers keep inputs and outputs for a while, for example for abuse monitoring. How long, and whether this can be switched off, is set out in the contract terms.
- **Region and sub-processors:** where is inference run, where is data stored, who has support access?
- **All services, not just the model:** the vector database, hosting, OCR service and monitoring are often processors too.

What the contract says has to be reflected in the configuration: region and retention options belong in version-controlled infrastructure configuration, not in a forgotten click in a web console.

## Third-country transfers: what applies to US providers and EU hosting?

Transfers to countries outside the EEA need a basis under Chapter V GDPR (Art. 44 ff.):

- **Adequacy decision (Art. 45):** for the United States, [Implementing Decision (EU) 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj) of 10 July 2023 on the EU-US Data Privacy Framework (DPF) applies — but only to US companies certified under the DPF. The EU General Court dismissed the action against it on 3 September 2025 (T-553/23, Latombe v Commission). The applicant lodged an [appeal with the Court of Justice](https://eur-lex.europa.eu/eli/C/2025/6610/oj) on 31 October 2025 (C-703/25 P); as of December 2026 the case is pending.
- **Standard contractual clauses (Art. 46):** the clauses of [Implementing Decision (EU) 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj), supplemented by an assessment of the law in the destination country.

Technically, there are three ways to limit the risk:

| Option | Third-country exposure | What to check |
|---|---|---|
| **Model API with EU data residency** | lower, but not zero | often limited to certain endpoints and customer groups; check support access, sub-processors and the provider's home jurisdiction |
| **Model via the EU region of a cloud platform** | depends on the platform contract | pin the region in configuration; include the provider's home jurisdiction in the assessment (e.g. the US CLOUD Act) |
| **Self-hosted open model** (EU data centre or own servers) | no transfer to a model provider | operations, updates, GPU capacity and security are your responsibility |

One architectural principle helps whatever the outcome of the Latombe case: encapsulate the model call behind your own interface. Switching provider or region then becomes a configuration change with a regression test — not a rebuild.

## Pseudonymisation and redaction: what does the model actually see?

The most effective data minimisation is not putting data into the prompt at all: an inbound mail classifier rarely needs the account number. Next comes pseudonymisation, which Art. 32(1)(a) GDPR explicitly names as a safeguard:

1. **Detect:** fixed patterns (e-mail, phone number, IBAN) with rules; names, places and organisations with named entity recognition.
2. **Replace:** with stable placeholders such as `[PERSON_1]`, so the model can still follow references.
3. **Keep the mapping separate:** the placeholder → plain text table stays in your system, encrypted, linked to the case and deleted with it.
4. **Restore:** after the response, placeholders are replaced again for the authorised user.

```python
import re

PATTERNS = {
    "EMAIL": re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"),
    "IBAN": re.compile(r"\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b"),
}

def pseudonymise(text: str) -> tuple[str, dict[str, str]]:
    mapping: dict[str, str] = {}
    for kind, pattern in PATTERNS.items():
        for i, match in enumerate(dict.fromkeys(pattern.findall(text)), start=1):
            placeholder = f"[{kind}_{i}]"
            mapping[placeholder] = match
            text = text.replace(match, placeholder)
    # Names, addresses, places: add named entity recognition
    return text, mapping
```

Know the limits: free text contains indirect identifiers (“the only midwife in Kehl”), OCR distorts patterns, attachments and tables get missed. Pseudonymisation is therefore one layer of protection, not a free pass. The EDPB has published [Guidelines 01/2025 on pseudonymisation](https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en) (16 January 2025, version for public consultation).

## Deletion: how do you remove data from a vector index, caches and logs?

This is where RAG differs clearly from training. In its [guidance on generative AI systems using the RAG method](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/publikationen/DSK/orientierungshilfen/2025-DSK-OH_RAG.pdf) (version 1.0, October 2025), the DSK notes that entries in the vector database and reference documents are directly addressable and can therefore be deleted in a targeted way, and that standard deletion mechanisms based on retention periods can be used. The problems of deletion within the language model itself remain. And according to the DSK, a filter that suppresses unwanted outputs is not erasure within the meaning of Art. 17.

Three design rules follow:

1. **Personal knowledge belongs in the knowledge base, not in the model.** Fine-tune on customer data only when it is truly necessary — once trained in, it is hard to take back.
2. **Every chunk carries its origin.** Metadata such as source ID, tenant, purpose and deletion date make erasure and access requests possible in the first place. Embeddings are computed from the text; treat them like the text itself.
3. **Deletion follows the source.** When a document is deleted in the source system or its retention period expires, an event triggers deletion in every derived store.

| Storage location | Typical deletion |
|---|---|
| Reference documents, chunks, embeddings | deletion by source ID, triggered by the source system or the retention period |
| Semantic cache, response cache | short time to live (TTL); invalidated when the source is deleted |
| Conversation histories | retention per purpose; users can delete their own histories |
| Logs and traces | plain text avoided where possible; short retention for anything with content |
| Evaluation datasets | pseudonymised or synthetic; origin documented |
| Backups | rotation with a fixed period; documented when deleted data is gone from backups too |
| Retention at the provider | governed by contract and configuration (see processing agreements) |

## Access rights, encryption and logging without plain text

A language model cannot itself control which user may see which information — the DSK points this out in its RAG guidance as well. Permission and role concepts therefore apply in the vector database and to the reference documents: permissions are taken over from the source system and filtered on every search. The article [Integrating AI into existing systems](/en/articles/integrating-ai-into-existing-systems/) shows what this looks like in an integration.

On top of that come the Art. 32 basics: encryption in transit and at rest, credentials in a secret store, tenant separation. For logging, request ID, model version, duration, token count and source IDs are usually enough. If you need full prompts for debugging, store them pseudonymised, with short retention and restricted access. And because e-mails or documents can contain hidden instructions (prompt injection), an AI must not have tools that let it send data to arbitrary destinations. A personal data breach generally has to be reported to the supervisory authority within 72 hours (Art. 33) — without good logs, that is hard to manage.

## Automated decisions: where must a human decide?

Under Art. 22 GDPR, decisions that produce legal effects or similarly significantly affect a person must, as a rule, not be based solely on automated processing. The DSK stresses that the person deciding needs real discretion; merely formal involvement is not enough, and time pressure must not lead to AI results being adopted unchecked. In the SCHUFA judgment of 7 December 2023 (C-634/21), the Court of Justice held that an automatically calculated score can itself be such a decision if it plays a decisive role.

In technical terms: the interface shows the sources, the human can deviate without friction, and every decision is logged with the approver. If nobody ever deviates from the proposal, that is a warning sign rather than a success.

## What do regulators and legislators say?

- **DSK, [“Künstliche Intelligenz und Datenschutz”](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf)** (6 May 2024, version 1.0): a checklist for controllers using LLM applications — from purpose and legal basis to training and input history (off by default), company accounts and the DPIA.
- **DSK, [guidance on recommended technical and organisational measures for the development and operation of AI systems](https://datenschutzkonferenz-online.de/media/oh/DSK-OH_KI-Systeme.pdf)** (June 2025): aimed at manufacturers and developers, structured by design, development, roll-out and operation.
- **DSK, guidance on RAG systems** (October 2025): see the deletion section above.
- **EDPB, Opinion 28/2024** (18 December 2024): whether a model is anonymous is assessed case by case; legitimate interest as a legal basis requires a three-step test (interest, necessity, balancing); if a model was developed with unlawfully processed data, this can affect the lawfulness of its later deployment unless the model has been anonymised.
- **Digital Omnibus:** on 19 November 2025 the European Commission proposed amendments to the GDPR, including to the definition of personal data and to processing for AI. The EDPB and the EDPS issued a [joint opinion](https://www.edpb.europa.eu/news/news/2026/digital-omnibus-edpb-and-edps-support-simplification-and-competitiveness-while_en) in February 2026, advising against changing that definition. The Council adopted its negotiating mandate in October 2026; the European Parliament's position was still pending at the time of writing. The proposal is not applicable law — plan with the GDPR as it applies today.
- **EU AI Act:** the [AI Act, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), does not affect the GDPR (Art. 2(7)). Both apply side by side; documentation, logging and human oversight can be built together. More in the article [EU AI Act implementation guide](/en/articles/eu-ai-act-implementation-guide/).

## Checklist for the meeting with your data protection officer

Bring documents to the first meeting that can actually be reviewed:

1. **Purpose and use case** in two sentences, including what the AI does not do.
2. **Data categories**, explicitly including special categories under Art. 9 and employee data.
3. **Data flow map** with all steps and side paths.
4. **Roles:** controller, processor, sub-processors — with a list of services.
5. **Third-country exposure** of each service and the intended transfer mechanism.
6. **Provider settings:** training, retention, region — with evidence from the configuration.
7. **DPIA screening**, checked against the supervisory authorities' lists of processing that requires one.
8. **Technical and organisational measures** (Art. 32), including pseudonymisation and access rights.
9. **Deletion concept** with a retention period for each storage location.
10. **Data subject rights process:** how are access and erasure fulfilled across all stores?
11. **Transparency texts** for the privacy notice and the interface; **human decision** wherever Art. 22 may apply.
12. **Employee representatives** involved when the application affects staff — as the DSK also recommends.

## Testing: how do you check that data protection actually works?

Art. 32(1)(d) GDPR requires a process for regularly testing, assessing and evaluating the effectiveness of the measures. For AI applications this means: data protection is tested like any other requirement — automated and in the pipeline, not once before go-live.

- **Test data:** synthetic data for development and CI; pseudonymised real samples only with the DPO's agreement and with documented deletion.
- **Measure redaction:** an annotated test set with known personal data. Recall is what matters: every missed name is a leak, one placeholder too many is merely cosmetic.
- **Edge cases:** names that are also words (“Mr Baker”, “Ms White”), IBANs with spaces, OCR errors, data in tables, signatures and attachments, multilingual text.
- **Prove deletion:** create a document, index it, delete it in the source system — then check that it has disappeared from the index, cache, search results and logs.
- **Check permissions:** user A must not find user B's documents through search, not even with cleverly worded questions.
- **Prompt injection:** test cases in which a document asks the AI to disclose or forward data.

As an ISTQB-certified test automation engineer who has worked on distributed systems since 2015, this is where I see the biggest lever: a data protection measure that is not tested is an assumption. The article [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/) explains how such tests fit into evaluating an LLM application.

## Frequently asked questions

### Can I send customer data to a model like ChatGPT?

That depends on the contract, configuration and legal basis, not on the model: at minimum a DPA, no training on your data, clear retention and a lawful third-country transfer. Employees' personal accounts are not suitable; the DSK recommends company accounts.

### Is EU hosting enough for GDPR compliance?

No. EU hosting settles the third-country transfer question fully or in part. Purpose limitation, legal basis, deletion, data subject rights and security remain separate obligations.

### Do I need a data protection impact assessment?

Often, yes. Under Art. 35 it is required where processing is likely to result in a high risk to individuals; the DSK expects this to be the case frequently for AI applications. Screening with your DPO will show whether it applies to you.

### Should I wait for the Digital Omnibus?

No. The proposal is still in the legislative process and not in force. An architecture with known data flows, pseudonymisation and a deletion concept remains sensible under any foreseeable version.

---

**Want to build a GDPR-compliant AI application or retrofit an existing one?** As a freelancer, I implement data flows, processing agreements, EU hosting, pseudonymisation and deletion concepts — with tests that show the measures work, and aligned with your data protection officer. More under [Services: data protection (GDPR)](/en/forward-deployed-engineer/#dsgvo), or describe your project directly in the [project form](/en/forward-deployed-engineer/#projekt). The article [Digital mailbox](/en/articles/digital-mailbox-inbound-mail-ai-ebo-bebpo/) shows how inbound mail can be processed with AI while respecting data protection.
