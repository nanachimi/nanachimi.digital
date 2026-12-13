---
title: "Implementing the EU AI Act: risk classes, deadlines, transparency and human oversight in practice"
description: "How to implement the EU AI Act technically: roles and risk classes, deadlines after the Digital Omnibus, transparency, logging, human oversight and AI literacy."
slug: eu-ai-act-implementation-guide
date: 2026-12-13
category: technologie
tags: [EU AI Act, AI regulation, risk classes, high-risk AI, transparency obligations, human oversight, AI literacy, Digital Omnibus, Forward Deployed Engineer]
---

**For most companies, implementing the EU AI Act means listing every AI application, determining their role and the risk class, and building the resulting obligations into the technology: transparency notices, labelling, logging, human oversight, testing and AI literacy in the team.** Since 2 August 2026 most of the AI Act applies; under the Digital Omnibus on AI, the obligations for high-risk AI listed in Annex III only apply from 2 December 2027.

This article is for companies that use or build applications based on large language models (LLMs). It describes the technical implementation as a complement to your legal advice — it does not replace it. Information as of 13 December 2026.

## What does the EU AI Act regulate?

[Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) applies directly in every EU member state. It regulates AI according to risk: the greater the possible harm to health, safety and fundamental rights, the stricter the obligations.

Under Art. 3(1), an **AI system** is a machine-based system that infers from the input it receives how to generate outputs such as predictions, content, recommendations or decisions. Almost every LLM application qualifies: the chatbot on your website, the assistant that sorts incoming mail, the search over your intranet. The regulation deals separately with **general-purpose AI models** (GPAI) — the language models themselves.

Your obligations depend on two questions: **what role does your company play** and **what risk class does the application fall into?**

## Which deadlines apply — and what did the Digital Omnibus change?

| Date | What applies |
|---|---|
| 1 August 2024 | The AI Act enters into force |
| 2 February 2025 | Prohibited practices (Art. 5) and AI literacy (Art. 4) |
| 2 August 2025 | Obligations for GPAI models (Chapter V), governance, penalties (Art. 99) |
| 27 July 2026 | Digital Omnibus Regulation (EU) 2026/1744 enters into force; Art. 4 rewritten, among other changes |
| 29 July 2026 | German implementing act KI-MIG enters into force |
| 2 August 2026 | General application, including the transparency obligations of Art. 50 |
| 2 December 2026 | New prohibitions (Art. 5(1), points (ba) and (bb)); end of the transition period for marking under Art. 50(2) for generative systems already on the market before 2 August 2026 |
| 2 August 2027 | GPAI models placed on the market before 2 August 2025 must comply |
| 2 December 2027 | High-risk AI under Art. 6(2) and Annex III (employment, credit, education and more) |
| 2 August 2028 | High-risk AI under Art. 6(1) and Annex I (AI in regulated products) |

### What did the Digital Omnibus on AI change?

On 19 November 2025 the European Commission proposed simplifying the implementation of the AI Act ([COM(2025) 836](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0836)). The proposal has since been adopted as [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) of 8 July 2026, published in the Official Journal on 24 July 2026 and in force since 27 July 2026. For companies, these points matter most:

- **High-risk obligations postponed:** Annex III from 2 December 2027 instead of 2 August 2026, Annex I from 2 August 2028 instead of 2 August 2027. The reason: harmonised standards and guidance were not ready in time.
- **Existing systems:** high-risk systems placed on the market before those dates are only covered if their design changes significantly afterwards. Systems intended for public authorities must comply by 2 August 2030.
- **AI literacy rewritten:** providers and deployers must now "take measures to support the development of AI literacy of their staff"; they do not have to guarantee any specific level. The Commission's proposal would have shifted most of the duty to the Commission and the member states — the adopted text keeps it with companies.
- **New prohibitions from 2 December 2026:** AI systems that generate realistic intimate imagery of identifiable people without consent, and systems that generate child sexual abuse material.
- **Transparency not postponed:** Art. 50 has applied since 2 August 2026. Only providers of generative systems already on the market before that date had until 2 December 2026 for machine-readable marking.
- **Relief for SMEs and small mid-caps (SMCs):** simplified technical documentation using a Commission form, proportionate quality management and consideration of economic viability when fines are set.
- **Less duplication:** the fundamental rights impact assessment may cross-reference the data protection impact assessment (DPIA). A new Art. 4a governs when special categories of personal data may be processed to detect and correct bias.

In short: if you had planned the high-risk obligations for August 2026, you have gained time. Prohibitions, AI literacy and transparency obligations already apply, though.

## Provider or deployer: what role does your company play?

| Role | Definition (Art. 3) | Typical example |
|---|---|---|
| **Provider** | Point 3: develops an AI system or has it developed and places it on the market or puts it into service under its own name | Software vendor with an AI product; company with an in-house assistant |
| **Deployer** | Point 4: uses an AI system under its authority, except for personal non-professional use | Company using an AI assistant in customer service |
| **Importer** | Point 6: established in the EU, places on the market an AI system of a provider from a third country | Sales subsidiary for a US product |
| **Distributor** | Point 7: makes an AI system available in the supply chain without being provider or importer | Reseller, systems integrator |

For LLM applications this usually means:

- **You use an off-the-shelf tool** — a chat assistant or a copilot in your office software: you are a **deployer**.
- **You build your own application on a model via API** and use it under your name, even only internally: you are the **provider** of that AI system — "putting into service" includes own use under Art. 3(11) — and its deployer at the same time.
- **The vendor of the language model** is the provider of the GPAI model. Fine-tuning usually does not turn you into a model provider: the [Commission's guidelines](https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-general-purpose-ai-providers) use as an indicative criterion training compute for the modification of more than one third of the original model's training compute.

### When do you become the provider of a high-risk system?

Art. 25(1) lists three cases in which a deployer, distributor or importer takes on the provider's obligations:

1. They put **their name or trademark** on a high-risk system.
2. They make a **substantial modification** to a high-risk system and it remains high-risk.
3. They **change the intended purpose** of a system — including a general-purpose AI system — so that it becomes high-risk.

For LLMs, the third case matters most. If you use a general chat assistant to pre-screen job applications, you are using it for an Annex III purpose — and you carry the provider obligations. Since the Digital Omnibus, the original provider must then help with documentation, known limitations and access for testing, unless it has expressly excluded high-risk use.

## Which risk class does your AI application fall into?

| Class | Basis | Examples | Consequence |
|---|---|---|---|
| **Prohibited** | Art. 5 | Manipulation causing significant harm; social scoring; emotion recognition in the workplace and in education (except for medical or safety reasons); untargeted scraping of facial images; biometric categorisation by sensitive traits | prohibited since 2 February 2025 |
| **High-risk** | Art. 6 with Annexes I and III | Recruitment and performance evaluation of employees, creditworthiness of natural persons, risk and pricing in life and health insurance, access to education, assessment of public benefits | risk management, data quality, documentation, logs, human oversight, conformity assessment; from 2 December 2027 or 2 August 2028 |
| **Transparency obligations** | Art. 50 | Chatbots, AI-generated text, images, audio and video, deepfakes, emotion recognition | disclosure and marking obligations since 2 August 2026 |
| **Minimal risk** | — | Spam filters, translation, internal summaries, coding assistants | no specific obligations apart from AI literacy (Art. 4) |
| **GPAI models** (separate track) | Art. 51 ff. | the vendors' language models | technical documentation, copyright policy, summary of training content; additional obligations for systemic risk (presumed above 10²⁵ FLOP of training compute) |

The classes are not mutually exclusive: a high-risk system that talks to people must also meet the transparency obligations. For GPAI model providers, a voluntary [Code of Practice](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai) has existed since 10 July 2025; the Commission and the AI Board have confirmed it as an adequate tool for demonstrating compliance.

### When is an Annex III system not high-risk after all?

Art. 6(3) provides an exception where a system poses no significant risk and does not materially influence the outcome of a decision — for example because it performs a narrow procedural task, improves the result of a previously completed human activity, detects deviations from prior decision-making patterns without replacing the human assessment, or performs a preparatory task. **Profiling of natural persons is always high-risk.** A provider relying on the exception must document its assessment and register the system (Art. 6(4), Art. 49(2)). On 19 May 2026 the Commission published [draft guidelines](https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems) with practical examples.

### Typical LLM applications — a first classification

| Application | Typical classification | What to do |
|---|---|---|
| Website chatbot for customer questions | Transparency (Art. 50(1)) | Disclose that an AI is answering; offer a hand-over to a human |
| Knowledge assistant (RAG) for internal documents | Minimal risk | AI literacy, access rights, tests |
| Sorting and summarising incoming mail | Mostly minimal risk | Check whether outputs decide anything about people |
| Generated images, audio or video for marketing | Transparency (Art. 50(2) and (4)) | Machine-readable marking (provider); disclose deepfakes (deployer) |
| Pre-screening or scoring job applications | **High-risk** (Annex III, point 4) | Full high-risk obligations from 2 December 2027 |
| Credit scoring of private customers | **High-risk** (Annex III, point 5(b)) | Fundamental rights impact assessment as well |
| Emotion recognition of employees | **Prohibited** (Art. 5(1)(f)) | Do not use |

This table is a starting point, not a case-by-case assessment. What counts is the specific intended purpose — as with incoming mail in a [digital mailbox](/en/articles/digital-mailbox-inbound-mail-ai-ebo-bebpo/): sorting is not the same as deciding on an application.

## What must deployers of high-risk AI do?

From 2 December 2027 (Annex III), Art. 26 requires deployers, among other things, to:

- use the system in accordance with the provider's **instructions for use**,
- assign **human oversight** to people with the necessary competence, training and authority,
- to the extent they control the input data, ensure it is **relevant and sufficiently representative**,
- **monitor** operation, inform the provider and the market surveillance authority of risks and suspend use; report serious incidents immediately,
- keep the automatically generated **logs for at least six months**, to the extent they are under their control,
- **inform workers' representatives and employees** before use in the workplace,
- inform people who are subject to decisions made or prepared by the system (Art. 26(11)).

Public bodies, private entities providing public services and deployers of systems for credit scoring and for risk assessment in life and health insurance must carry out a **fundamental rights impact assessment** beforehand (Art. 27). Anyone affected by a decision based on a high-risk system has a **right to an explanation** (Art. 86).

## What do Articles 12, 14 and 15 require technically?

These requirements are addressed to providers of high-risk systems. They are nevertheless a good benchmark for any AI application:

- **Record-keeping (Art. 12):** the system automatically records events over its lifetime so that its functioning is traceable. Providers keep the logs for at least six months (Art. 19), and so do deployers (Art. 26(6)).
- **Human oversight (Art. 14):** the people overseeing the system must understand its capabilities and limitations, remain aware of **automation bias** — the tendency to accept outputs without checking them —, interpret outputs correctly, be able to disregard or reverse them in any given case and halt the system safely with a "stop" button or a similar procedure.
- **Accuracy, robustness, cybersecurity (Art. 15):** appropriate performance that stays consistent over the lifecycle, resilience against errors and against manipulation — data poisoning, model poisoning and adversarial examples are named explicitly. For LLM applications, prompt injection belongs in the same family.

## How do you implement the AI Act technically?

### 1. Build an AI inventory

No overview, no classification. An AI register records for each application:

| Field | Example |
|---|---|
| Name, purpose, owner | "Mailbox assistant", classifies incoming mail, head of case handling |
| Role | Provider (in-house development) and deployer |
| Model and version | The vendor's model name and pinned version number |
| Data | Inputs, personal data, storage location |
| Affected people | Employees, customers, applicants |
| Risk class with rationale | Minimal risk; no decisions about people |
| Measures | Transparency notice, logs, approval step, test suite |
| Last review | Date, reason |

The inventory also covers purchased tools and AI features in existing software — that is where "shadow AI" often appears.

### 2. Classification as a workflow, not a one-off opinion

Classification always follows the same questions: Is it an AI system? What is our role? Does Art. 5 apply? Annex I or III? Does the Art. 6(3) exception apply? Which transparency obligations apply? The result is stored in the register with its rationale. Any change of purpose, model or audience triggers a new review — as a mandatory field in the change process, not as a calendar reminder.

### 3. Transparency in the user interface

Anyone interacting with an AI must be able to recognise this clearly at the latest at the first interaction, and the notice must be accessible (Art. 50(1) and (5)). In practice: a visible notice in the chat window, an identifiable sender for AI-generated e-mails and an easy way to reach a human.

### 4. Mark generated output

Providers of generative systems must mark outputs in a **machine-readable** format as artificially generated (Art. 50(2)) — for example with metadata and watermarks. Deployers must disclose deepfakes, as well as AI-generated text published to inform the public on matters of public interest, unless a human has reviewed it and holds editorial responsibility (Art. 50(4)). The voluntary [Code of Practice on marking and labelling of AI-generated content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content), published on 10 June 2026, offers practical help.

### 5. Logging and traceability

Every request should be traceable from input to effect. A log entry might look like this:

```json
{
  "time": "2026-12-13T09:41:07Z",
  "system": "mailbox-assistant",
  "version": { "app": "1.8.2", "model": "<pinned model version>", "prompt": "classification-v14" },
  "request_id": "c1f3…",
  "user": "pseudonym:7a92…",
  "sources": ["doc-4711"],
  "output_hash": "sha256:…",
  "decision": { "type": "approved", "by": "pseudonym:51be…", "edited": true }
}
```

This makes it possible to show which version made which suggestion and who approved it. Logs contain personal data: pseudonymise them, restrict access and automate deletion when the retention period ends.

### 6. Build in human oversight

Human oversight is a feature of the software, not just a line in a policy:

- **Approval steps** before any external effect or any effect on people — with sources and reasoning next to the suggestion.
- **Make disagreeing easy:** correcting or rejecting must not take more clicks than confirming; otherwise automation bias sets in.
- **Spot checks**, including on cases that pass automatically.
- **Switching off** via a feature flag or a fallback to the manual process, tested and documented.

### 7. Evaluation and testing

Accuracy and robustness can only be demonstrated with tests: a golden set of real cases, metrics with thresholds, checks for bias between groups of people, attack tests against prompt injection and regression testing on every model or prompt change. The article [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/) shows how.

### 8. Documentation

For high-risk systems, Annex IV requires comprehensive technical documentation, in simplified form for SMEs and small mid-caps. For all other systems a short system description pays off: purpose, limitations, data flows, model versions, test results, oversight measures. It is best kept in the repository and updated with every release.

### 9. Detect and report incidents

Providers of high-risk systems must report serious incidents — no later than 15 days after becoming aware of them, sooner in the most severe cases (Art. 73). Deployers inform the provider first. Technically this requires monitoring with thresholds, a reporting channel and a runbook. More on operations in the article [AI in production](/en/articles/ai-in-production-deployment-and-operations/).

### 10. Build AI literacy in the team

Art. 4 calls for measures that fit the role and the context of use: case handlers need different knowledge from developers or managers. Useful topics are the limits of language models, made-up answers, data protection, prompt injection and how to use approval steps. In its [guidance on AI literacy](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/KI/7_Kompetenz/start.html) (June 2025, before the rewrite), Germany's Federal Network Agency (Bundesnetzagentur) recommends documenting the measures; certificates or an AI officer are not required.

## Who enforces the AI Act in Germany?

Germany's [Act on Market Surveillance and Innovation Promotion for Artificial Intelligence (KI-MIG)](https://www.gesetze-im-internet.de/ki-mig/) of 22 July 2026 (BGBl. 2026 I No. 223) has been in force since 29 July 2026:

- the **Bundesnetzagentur** is the central market surveillance authority (Section 2(1)), single point of contact and complaints office; within it, an independent **AI market surveillance chamber** is responsible for particularly sensitive high-risk areas such as law enforcement, migration and the administration of justice,
- **BaFin** for AI systems directly linked to regulated financial activities of the companies it supervises,
- the existing **product surveillance authorities** for AI in Annex I products, and **state (Länder) authorities** for public bodies of the Länder,
- the Bundesnetzagentur must set up at least one **AI regulatory sandbox** (Section 13); since July 2025 it has also run an [AI Service Desk](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2025/20250703_KI_ServiceDesk.html) with information for companies.

In other member states, the authorities designated by each country enforce the rules; the maximum fines, however, are set by the regulation itself (Art. 99). The higher amount applies, the lower one for SMEs and small mid-caps:

| Infringement | Maximum |
|---|---|
| Prohibited practices (Art. 5) | EUR 35 million or 7 % of worldwide annual turnover |
| Obligations of providers, deployers, importers, distributors; transparency (Art. 50) | EUR 15 million or 3 % |
| Incorrect or incomplete information supplied to authorities | EUR 7.5 million or 1 % |
| Additionally in Germany (Section 15 KI-MIG), e.g. missing fundamental rights impact assessment or explanation under Art. 86 | up to EUR 50,000 |

## How do the AI Act and the GDPR fit together?

The AI Act does not affect the GDPR (Art. 2(7)). As soon as personal data is processed, both apply side by side:

- The data protection impact assessment under Art. 35 GDPR draws on the information supplied by the provider (Art. 26(9)); the fundamental rights impact assessment may cross-reference it.
- Decisions based solely on automated processing that produce legal effects are only permitted in limited cases (Art. 22 GDPR) — one more reason for genuine approval steps.
- Logs and test data are personal data: data minimisation, storage location and deletion periods apply to them too.

To build GDPR-compliant AI applications, read the article [GDPR and AI applications](/en/articles/gdpr-ai-applications-data-protection/); a short overview is in the section [Data protection and the EU AI Act](/en/articles/ai-in-production-deployment-and-operations/#data-protection-and-the-eu-ai-act) of the article on AI in production.

## Why testing and human review are the best preparation

Much of the AI Act is classic quality management: showing that a system does what it should, knowing its limits, noticing errors, being able to intervene. That is exactly what systematic testing and well-designed approval steps deliver. The more AI moves into everyday processes, the more human review matters — not as a formality, but as a deliberately built control with measurable effect.

I have been building distributed systems since 2015, including as an engineer at SAP and as a consultant at Accenture. As an ISTQB-certified Test Automation Engineer and Certified Kubernetes Application Developer (CKAD), I build AI applications in which test suites, logging and human oversight are part of the architecture from day one.

## Frequently asked questions

### Is a chatbot on my website high-risk?

As a rule, no. A chatbot that answers customer questions falls under the transparency obligation in Art. 50(1): users must be able to tell that they are talking to an AI. It only becomes high-risk if it is used for an Annex III purpose, for example to decide on job applications or loans.

### Do we become a provider if we use a language model via API?

If you build your own application on it and use it under your name: yes, the provider of that AI system — not of the model. For minimal-risk applications or those with transparency obligations, the provider obligations are limited; they become extensive for high-risk systems.

### Does the AI Act apply to small companies too?

Yes, there is no size threshold. SMEs and small mid-caps get some relief, such as simplified technical documentation and lower maximum fines. AI literacy and transparency obligations apply to everyone.

### When do the high-risk obligations apply?

Under the Digital Omnibus on AI: from 2 December 2027 for Annex III systems and from 2 August 2028 for AI in Annex I products. In practice, the preparation — inventory, classification, logs, tests — takes longer than expected.

### Is an AI usage policy for the team enough?

As a start, yes; as implementation, no. Transparency notices, marking, logging and approval steps have to exist in the software and be tested. A policy describes what should apply — the technology makes sure it does.

---

**Want to classify your AI applications under the AI Act and implement the obligations technically?** I do this as a freelancer: AI inventory, risk classification, transparency notices, logging, human oversight and testing — as a complement to your legal advice. More under [Services: implementing the EU AI Act](/en/forward-deployed-engineer/#ai-act), or describe your project directly in the [project form](/en/forward-deployed-engineer/#projekt).
