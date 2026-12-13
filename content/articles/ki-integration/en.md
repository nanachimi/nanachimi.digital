---
title: "Integrating AI into existing systems: APIs, SAP, Kafka and GDPR in practice"
description: "AI integration: how to connect AI applications to APIs, databases, Kafka, SAP and inboxes — with proper permissions, GDPR compliance and traceability."
slug: integrating-ai-into-existing-systems
date: 2026-12-11
category: technologie
tags: [AI integration, systems integration, SAP, Kafka, GDPR, Forward Deployed Engineer]
---

**AI integration means connecting an AI application to a company's existing APIs, databases, event streams, ERP systems such as SAP and inboxes, so that it works with real data — while respecting permissions, GDPR and traceability.** This integration work is what turns an impressive demo into a tool that actually saves time in day-to-day operations.

## Why do so many AI projects stall at integration?

A large language model (LLM) can understand, summarize and draft text, and help prepare decisions. But it knows nothing about your customer orders, your inventory or your contracts. That information lives in systems that have grown over years: an ERP, a document management system, several databases, plus mailboxes and file shares.

In a prototype, this data is often exported by hand. In production, that no longer works, and questions come up that have less to do with AI than with systems integration:

- How does the AI get current data without putting load on the source systems?
- Who is allowed to see which data — and does that apply to the AI too?
- What happens when a connected system is unavailable?
- How can you trace, after the fact, what the AI based an answer on?

Answering these questions early saves expensive rework right before go-live.

## Which systems does an AI typically need to connect to?

| System | Typical role for the AI | What to watch |
|---|---|---|
| **REST and GraphQL APIs** | query data, trigger actions | authentication, rate limits, error handling |
| **Databases** (e.g. PostgreSQL, Oracle) | master data, history, metrics | read access, views rather than full access, load |
| **Event streams** (e.g. Apache Kafka) | react to new events | ordering, redelivery, idempotency |
| **ERP such as SAP** | orders, invoices, material master | official interfaces (e.g. OData, BAPIs), authorization concept |
| **Document management and archives** | contracts, manuals, case files as a knowledge source | versions, retention periods, access rights |
| **E-mail and digital inboxes** | classify requests, draft replies | personal data, attachments, hand-off to humans |
| **Legacy systems** | data that exists nowhere else | often no API: exports, file interfaces or adapters |

The AI application itself rarely talks to all of these directly. A proven approach is a thin integration layer: dedicated services or tools with clearly defined functions that the AI is allowed to call. The Model Context Protocol (MCP) is a standard for exposing such tools to language models — more on that in the article on [LLM applications with RAG, MCP and agents](/en/articles/llm-applications-rag-mcp-agents/).

## Which integration pattern fits which use case?

Not every AI feature needs to respond in real time. The pattern you choose determines response times, resilience and cost.

| Pattern | How it works | Good fit for |
|---|---|---|
| **Synchronous API call** | request in, response out, the user waits | chat assistants, search, quick lookups |
| **Asynchronous via events or queues** | an event (e.g. "new invoice received") triggers processing, the result arrives later | document processing, classification, longer workflows |
| **Batch** | periodic processing of large volumes, e.g. overnight | reporting, data cleanup, building a search index |
| **Human-in-the-loop** | the AI proposes, a person reviews and approves | anything customer-facing or involving money, contracts or people |

In practice, these patterns are combined. For example: incoming e-mails are published as events to Kafka, a service classifies them asynchronously with a language model and drafts a reply — which a team member approves or corrects with one click. The model makes no final decisions; it saves time on preparation.

Asynchronous processing has another advantage: language models are slower and less predictable than conventional services. A queue absorbs load peaks and short provider outages.

## Read, suggest, act: expand access step by step

A safe approach is to widen the AI's permissions in stages:

1. **Read:** the AI answers questions based on existing data.
2. **Suggest:** the AI prepares drafts — a reply, a booking, an order — and a person approves them.
3. **Act:** the AI carries out narrowly scoped actions itself, with limits, logging and a way to roll them back.

Each stage is unlocked only once the previous one has proven measurably reliable. How to measure that is covered in the article on [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/).

## Permissions: the AI may only see what the user may see

This is the most important principle of AI integration — and the most common mistake. Connected through a technical account that can read everything, an AI may show an employee HR files or other customers' records, simply because nothing stopped it.

Proven rules:

- **Propagate identity:** the AI queries data on behalf of the signed-in user (e.g. via OAuth 2.0 or your existing single sign-on), not with a master key.
- **Enforce permissions at retrieval:** when documents are indexed for semantic search (RAG), store their access rights alongside them and filter on every query.
- **Least privilege for tools:** every tool the AI can call gets exactly the permissions it needs, and no more.
- **Distrust content:** e-mails and documents can contain hidden instructions (prompt injection). Critical actions must never depend solely on what a piece of text says.

## Data protection: what GDPR means for AI integration

As soon as personal data is processed — which is almost always the case with e-mails, customer requests or HR processes — GDPR applies. For the architecture, that means:

- **Data processing agreements:** every external provider that processes the data, including the model provider, needs a data processing agreement under Article 28 GDPR.
- **Location:** many model providers and cloud platforms offer processing in EU data centers. Alternatively, open models can be self-hosted.
- **Data minimization:** send the model only the data the task requires. Names, addresses or account numbers can often be pseudonymized before the call and restored afterwards.
- **Retention:** check whether the provider stores inputs and outputs or uses them for training, and set deletion periods for your own logs.

These are technical guardrails, not legal advice. The legal assessment belongs with your legal team or data protection officer (DPO) — ideally from the start, not just before go-live.

## Traceability: design logging in from day one

When an AI answer turns out to be wrong, you need to know: what input came in? Which data was retrieved? Which model, in which version, answered? Who approved the result?

That requires a structured log per transaction, with a correlation ID that spans every system involved. It lets you analyze errors, turn real problems into test cases and track cost per use case. Keep in mind that personal data in logs is itself a data protection concern: store references rather than full texts where possible, and set deletion periods.

Another reason to build traceability in from the start is the **EU AI Act**. The EU's regulation on artificial intelligence entered into force in 2024 and applies in stages. It takes a risk-based approach: for high-risk systems it requires, among other things, automatic logging and human oversight; for other systems, transparency obligations are the main concern. Which obligations apply to your use case is a legal question. But a system that logs its decisions and includes human approval is better prepared for any of these classifications than one that needs traceability bolted on later.

What monitoring and operations look like after launch is covered in [AI in production: deployment and operations](/en/articles/ai-in-production-deployment-and-operations/).

## Common pitfalls in AI integration

- **Direct full access to production databases:** puts load on systems and bypasses permissions. Use views, read replicas or dedicated interfaces instead.
- **No error handling:** model providers have outages and rate limits. Without retries, timeouts and a sensible fallback, the process grinds to a halt.
- **No idempotency for events:** if a Kafka event is processed twice, it must not result in two bookings or two e-mails.
- **Stale search indexes:** when a contract changes in the archive, the index has to follow — otherwise the AI answers with the old version.
- **Underestimating SAP and legacy systems:** interfaces, authorizations and approval processes take time and the right contacts. Plan for them up front.
- **No human in the loop:** for anything with external impact, an approval step is almost always the right starting point.

## Who delivers an AI integration?

AI integration sits between disciplines: it requires knowledge of language models, but above all solid software engineering in established system landscapes. That is exactly what the [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) role is for: an engineer who works inside the client's team, learns the systems on site and sees the solution through to production — rather than handing over a concept.

I have been building distributed systems since 2015, including as an engineer at SAP and a consultant at Accenture, in large programs built on microservices, Kafka and Spring Boot. In AI projects, that integration experience often matters more than the choice of model.

## Conclusion

An AI model on its own creates no value. The value comes from integration: clean interfaces to APIs, databases, Kafka, SAP and inboxes, the right integration pattern, permissions that apply to the AI as well, GDPR-compliant data flows and logging that makes every answer traceable. Build these in from the start, and AI reaches production faster and more safely.

Want to connect an AI application to your existing systems? [See how I work as a freelance Forward Deployed Engineer](/en/forward-deployed-engineer/) — or describe your project directly in the [project request form](/en/forward-deployed-engineer/#projekt), where you can also indicate a budget.
