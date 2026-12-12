---
title: "LLM applications for business: RAG, tool calling, MCP and AI agents explained"
description: "What LLM applications companies build and how: RAG, AI assistants with tool calling, MCP servers and agents — with a comparison table and the typical risks."
slug: llm-applications-rag-mcp-agents
date: 2026-12-11
category: technologie
tags: [LLM applications, RAG, MCP, AI agents, AI integration, AI development, Forward Deployed Engineer]
---

**An LLM application is software that connects a large language model to a company's data and systems.** Four building blocks come up again and again: RAG to answer questions from internal knowledge, tool calling to take actions in other systems, MCP as an open standard for those connections, and agents for multi-step tasks — and for most use cases, one simple building block is all you need.

## What is an LLM application?

On its own, a language model knows nothing about your contracts, your ticketing system or today's stock levels. It can understand and write text, but it only knows what was in its training data. An LLM application closes that gap: it gives the model the right information at the right moment and, where it makes sense, the ability to act.

Common examples:

- an internal assistant that answers questions about policies, manuals or product data,
- first-pass triage of incoming e-mails or tickets,
- extracting structured data from documents such as invoices or forms,
- an assistant that looks something up in the CRM, books an appointment or prepares a draft.

Which of these ideas is worth pursuing in your company is a separate question, covered in [How to find and prioritize AI use cases](/en/articles/how-to-find-and-prioritize-ai-use-cases/).

## RAG: how does AI answer questions from your own knowledge?

Retrieval-Augmented Generation (RAG) is the most common pattern for LLM applications. The idea is simple: before the model answers, the system retrieves the relevant passages from your documents and hands them to the model. The model then writes its answer based on those sources rather than from memory.

A RAG pipeline has only a few steps, but each one matters:

1. **Prepare the documents:** PDFs, wiki pages, tickets or database records are ingested and cleaned up.
2. **Chunking:** texts are split into meaningful sections. Chunks that are too large dilute the search; chunks that are too small lose their context.
3. **Embeddings:** each chunk is turned into a numeric vector that captures its meaning, so the search also finds passages that use different words from the question.
4. **Vector database:** the vectors are stored and indexed, for example in PostgreSQL with a vector extension or in a dedicated database such as Milvus.
5. **Retrieval and answer:** the chunks closest to the question are retrieved, often combining semantic search with classic keyword search, and passed to the model.
6. **Cite the sources:** the answer points to the documents it used. That builds trust and makes mistakes visible.

The key lesson from practice: the quality of a RAG application depends less on the model than on data preparation. Outdated documents, duplicate versions and badly structured PDFs are the most frequent causes of wrong answers.

## Tool calling: how can an AI assistant take action?

With tool calling (also known as function calling), the model receives a list of functions it is allowed to call, such as "find customer", "check order status" or "create appointment". Based on the request, it picks the right function and parameters. The call itself, however, is executed by your application, not by the model.

That distinction matters for security. Your software checks permissions, validates inputs and decides whether an action runs immediately or only after a human confirms it. Read-only actions are low-risk; write actions, like sending an e-mail or changing a record, need deliberate safeguards.

## MCP: what is the Model Context Protocol?

The [Model Context Protocol (MCP)](https://modelcontextprotocol.io) is an open standard introduced by Anthropic in November 2024. It defines a uniform way to connect AI applications to tools and data sources.

Put simply: instead of building a separate integration with your CRM, document archive or database for every AI application, you expose those systems once as an **MCP server**. Any compatible AI application, the **MCP client**, can then use the tools and data you have made available.

For a company, MCP offers three advantages:

- **Reuse:** one integration, many applications and models.
- **Clear boundaries:** the MCP server defines exactly which actions and data are available.
- **Less lock-in:** the interface is not tied to a single AI provider.

MCP is no substitute for sound architecture. Authentication, permissions and logging are still your responsibility. For more on connecting AI to what you already run, see [Integrating AI into existing systems](/en/articles/integrating-ai-into-existing-systems/).

## AI agents: when do they make sense, and when don't they?

An AI agent is an LLM application that plans and carries out several steps on its own: it calls a tool, evaluates the result, decides what to do next and repeats until the task is done.

That sounds like the answer to everything. It isn't. Every additional step can introduce errors, costs time and compute, and makes behaviour harder to predict. Agents are worth it when

- the path to a solution genuinely differs from case to case,
- several systems have to be queried in a varying order,
- intermediate results need to be checked and corrected.

If the process is always the same, you don't need an agent. A fixed workflow with a few AI steps will be more reliable, cheaper and easier to test. A good rule of thumb: start as simple as possible and add autonomy only where it has been shown to help.

## RAG, tool calling, agent or fine-tuning: which one when?

| Approach | Good for | Less suited for | Effort |
|---|---|---|---|
| **RAG** | questions about internal knowledge, answers with sources, content that changes often | actions in other systems, calculations over large datasets | medium, mostly data preparation |
| **Tool calling** | querying live data, triggering well-defined actions | open-ended, multi-step tasks without a fixed flow | low to medium |
| **Agent** | variable, multi-step tasks across several systems | recurring processes with fixed steps | high, especially testing and control |
| **Fine-tuning** | a fixed style, a fixed output format, highly specialised terminology | up-to-date knowledge, facts that change | high, needs good training data |

In practice these approaches are combined: an assistant uses RAG for knowledge questions and tool calling for actions, with the tools provided by an MCP server. Fine-tuning is rarely the first step. Knowledge belongs in the context, not in the model weights.

## Model-agnostic architecture: why not bet everything on one model?

Language models move fast. New versions ship, prices change, providers update their terms. A robust LLM application is therefore built so that the model stays replaceable:

- **An abstraction layer** between the application and the model API, so that switching doesn't mean rebuilding.
- **Freedom of hosting:** major providers, EU-hosted models or open-source models on your own infrastructure, depending on your data protection requirements.
- **Your own test sets**, so you can check before any switch that the new model performs at least as well on your tasks.

That last point is often underestimated. [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/) explains how to make quality measurable.

## What are the risks of LLM applications?

- **Hallucinations:** models can produce answers that sound convincing but are wrong. Countermeasures: RAG with source citations, clear instructions, "I don't know" rather than a guess, and systematic testing.
- **Permissions:** an assistant may only see what the current user is allowed to see. Access rights must be enforced at retrieval time and on every tool call, not just in the user interface.
- **Prompt injection:** instructions hidden in a document or an e-mail can push the model towards unwanted actions. Limit write actions and require confirmation where needed.
- **Data protection:** GDPR, data processing agreements, storage location and retention periods need to be settled before personal data is sent to a model. Depending on the use case, the EU AI Act adds requirements too.
- **Cost:** every request consumes compute. Long contexts, many agent steps and missing caching drive up the bill. Cost monitoring per use case belongs in the design from day one.

## How an LLM application comes together

Successful projects usually follow the same path: a clearly scoped use case, a quick [AI prototype with real data](/en/articles/ai-prototype-with-real-data/), measurable quality criteria, integration with existing systems and, finally, stable operation with monitoring.

That journey from idea to production is exactly what a [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) does. I have been working on distributed systems since 2015, including as an engineer at SAP and a consultant at Accenture, and I build RAG pipelines and MCP interfaces myself in my own products.

## Conclusion

LLM applications aren't magic, but they don't run themselves either. RAG, tool calling, MCP and agents are building blocks with clear strengths and limits. What makes the difference is the data, the integration, the testing and the operations — and the discipline not to add more complexity than the problem needs.

Planning an LLM application, or want to take an existing prototype to production? [Here's how I work as a freelance Forward Deployed Engineer.](/en/forward-deployed-engineer/) Use the [project request form](/en/forward-deployed-engineer/#projekt) to describe your project — you can also give a budget there.
