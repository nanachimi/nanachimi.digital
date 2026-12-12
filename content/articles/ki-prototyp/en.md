---
title: "AI prototype with real data: why a proof of concept without real-world data proves very little"
description: "An AI prototype only proves something when it is tested on your real data. How to scope it fast, handle data under GDPR and make a clear go/no-go call."
slug: ai-prototype-with-real-data
date: 2026-12-11
category: technologie
tags: [AI prototype, proof of concept, AI development, AI consulting, Forward Deployed Engineer]
---

**An AI prototype only tells you something if it is built and tested on your company's real data and real examples.** Demo data and assumptions show that a technology works in principle — not that it reliably solves your problem in your day-to-day work.

## Why demo data is misleading

Demo data is clean, complete and usually picked so the result looks good. Real data is not: crooked scanned invoices, emails covering three topics at once, product names spelled five different ways, internal abbreviations only the team understands.

An AI solution that shines on a tidy example can fail on exactly these details. Run a proof of concept on made-up data and you mostly test one thing: whether the demo was well built. With real data, you find out early:

- how well the AI handles your actual formats and edge cases,
- where the data itself is incomplete or contradictory,
- which errors occur and what they would cost in daily use,
- whether the business team would actually use the output.

## Proof of concept, prototype, MVP: what's the difference?

These terms are often used interchangeably. For an AI initiative, a clear distinction helps set expectations:

| Stage | Question it answers | Typical outcome |
|---|---|---|
| Proof of concept | Can AI handle this task at all? | Measured results on a sample of real cases |
| Prototype | What would the solution look like in the workflow? | A usable version the business team tries out |
| MVP / pilot | Does it work in real operation with real users? | Limited production use with monitoring |

In practice, proof of concept and prototype often blur together. What matters is that both rely on real data and answer one specific question.

## How do you scope an AI prototype in a short time?

A good prototype is deliberately small. Its job is to answer a question, not to preview a finished product. Four scoping rules work well:

1. **One use case, one workflow:** for example "classify incoming requests and route them to the right team" — not "improve customer service with AI". For choosing the right case, see [How to find and prioritize AI use cases](/en/articles/how-to-find-and-prioritize-ai-use-cases/).
2. **A fixed timebox:** a few weeks, not months. A deadline forces decisions.
3. **Explicit boundaries:** what is *not* part of the prototype? User management, full integration and high availability usually belong to a later phase.
4. **Named contacts:** someone from the business who knows the cases, and someone from IT who can provide data access.

## Which data belongs in the prototype?

Not all of it — a **representative sample**. It should include:

- **typical cases** that make up most of the daily work,
- **hard cases** where even experienced staff need to think twice,
- **edge cases and errors:** incomplete forms, wrong attachments, mixed languages,
- **a known correct answer** for each case, so the output can actually be assessed.

### Data protection: anonymize or pseudonymize?

Real data doesn't mean unprotected data. The GDPR distinguishes two approaches that are often confused:

- **Anonymized data** can no longer be linked to an individual. It falls outside the scope of the GDPR. True anonymization of free text is hard, though, because names, addresses or identifying details can hide anywhere in it.
- **Pseudonymized data** — for example names replaced by IDs — is still personal data. All GDPR obligations continue to apply.

In practice, for a prototype: as little personal data as possible (data minimization), access limited to the people involved, a clear deletion date after the project and — if an external AI service processes the data — a data processing agreement and a deliberate choice of where the data is stored. Bring your data protection officer in early; it saves weeks later on.

## Define success criteria up front

The most common proof-of-concept mistake: deciding what "good enough" means only after the demo. Then impressions decide, not results. Before the first test, agree on:

- **Quality:** what share of the sample must be handled correctly? Which errors are tolerable and which are not?
- **Value:** what time should be saved, which bottleneck removed — measured against today's process?
- **Constraints:** response time, cost per transaction, data protection requirements.
- **Exit criterion:** at what result do we stop?

The sample with its known answers becomes your first test set — the foundation for systematic testing later. More on that in [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/).

## How do you collect feedback from the business team?

Metrics alone aren't enough. An answer can be technically correct and still useless: too long, wrong tone, in the wrong place in the workflow. That's why the business team needs to be involved from day one:

- **Short cycles:** show a working version regularly, not just at the end.
- **Real tasks:** staff work through real cases with the prototype instead of watching a presentation.
- **Concrete feedback:** for each case, "works", "works with edits" or "unusable", plus one sentence on why.
- **Every error counts:** each reported error becomes a new test case.

The result is a shared understanding of what the AI can and cannot do — and an honest basis for the decision.

## Go or no-go: when to continue, when to stop?

A prototype should end with a deliberate decision, not an automatic extension.

| Outcome | Recommendation |
|---|---|
| Success criteria met, business wants to use it | **Go:** plan a pilot in real operation |
| Narrowly missed, causes clear and fixable (e.g. data quality) | **Iterate:** one short, time-boxed round of improvements |
| Clearly missed or value unclear | **No-go:** stop and document what you learned |
| The technology works, but the process doesn't fit | **Rescope:** adjust the use case rather than the technology |

A no-go isn't a failure. A prototype that shows early on that an initiative isn't worth it has done its job — and protects the budget that would otherwise have gone into a half-finished product.

## From demo to production: what's still missing

A successful prototype is a starting point, not a finished system. Getting to stable operation typically adds:

- **integration** with existing systems, permissions and workflows — see [Integrating AI into existing systems](/en/articles/integrating-ai-into-existing-systems/),
- **automated tests** and regression tests for every model or prompt change,
- **monitoring** of quality, errors and costs,
- **security and data protection** in continuous operation, not just during testing,
- **documentation and handover** to the internal team.

If you keep these points in mind while building the prototype, parts of it can be reused instead of thrown away. Closing exactly this gap between demo and production is what a [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) does.

## How I approach AI prototypes

I have been building distributed systems since 2015, including as an engineer at SAP and a consultant at Accenture, and I build my own products such as Zoomlupe and LosMach, including RAG pipelines and MCP interfaces. As an ISTQB-certified Test Automation Engineer, I insist on one thing: a prototype needs real-world test cases from day one, otherwise the decision comes down to gut feeling.

## Conclusion

An AI prototype should give you an honest answer: is this initiative worth it for your company — yes or no? You only get that answer with real data prepared in line with the GDPR, success criteria agreed in advance and a business team that is actively involved. Anything else is just a demo.

Planning an AI prototype or proof of concept? [Here's how I work as a freelance Forward Deployed Engineer](/en/forward-deployed-engineer/), or describe your project directly in the [project request form](/en/forward-deployed-engineer/#projekt) — you can also indicate a budget there.
