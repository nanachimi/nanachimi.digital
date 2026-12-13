---
title: "LLM Evaluation and Testing: How to Measure AI Quality"
description: "LLM evaluation makes the quality of an AI application measurable: golden sets, metrics, LLM-as-a-judge, regression tests and monitoring in production."
slug: llm-evaluation-and-testing
date: 2026-12-11
category: technologie
tags: [LLM evaluation, testing AI, quality assurance, RAG, AI integration, Forward Deployed Engineer]
---

**LLM evaluation means making the quality of an AI application measurable with real test cases, clear metrics and automated checks — instead of trusting the impression a demo leaves.** Testing AI properly takes a golden set built from real cases, an evaluation that runs automatically whenever the prompt or model changes, and monitoring that keeps measuring in production.

## Why can't you test AI applications like traditional software?

Traditional software is deterministic: same input, same output. A unit test checks that a function returns exactly the expected result for a given value. An application built on a large language model (LLM) behaves differently:

- The same question can produce differently worded answers — and several of them may be correct.
- A small prompt change can improve some cases while making others worse.
- Switching models changes the behavior even though your own code hasn't changed.
- Errors are often plausible. A made-up answer sounds just as convincing as a correct one.

The upshot: "looks good to me" is not a test result. Quality assurance for AI means moving from exact comparisons to assessments across many cases — with thresholds rather than a simple pass/fail per answer.

## What is a golden set, and how do you build one?

A golden set is a curated collection of test cases: the input, the expected result or evaluation criteria and — for RAG applications — the sources that should be retrieved. It is the foundation of any LLM evaluation.

How to build a useful golden set:

1. **Start from real cases:** requests, documents and emails from the business team's daily work, anonymized where needed. Invented examples are almost always too easy.
2. **Write down what "good" means:** not every answer needs exact wording. Criteria are often enough: "states the notice period", "cites the right document", "says honestly that the information is missing".
3. **Cover the range:** typical cases, edge cases, ambiguous requests and questions where the right answer is "I don't know".
4. **Agree on it with the business:** what counts as a good answer is decided by the people who do the work today, not by the engineering team alone.
5. **Keep growing it:** every failure found in testing or production becomes a new test case.

A golden set doesn't have to be huge to be useful. What matters more than size is that it reflects the real variety of requests.

## Which metrics matter in LLM evaluation?

| Metric | Key question | Typical check |
|---|---|---|
| Correctness | Is the answer factually right and complete? | Comparison with a reference, criteria checklist, expert review |
| Groundedness / faithfulness | Is the answer supported only by the retrieved sources? | Answer vs. context check, LLM-as-a-judge |
| Retrieval quality | Does search find the right documents? | Recall and precision of top results against expected sources |
| Format compliance | Does the output follow the agreed format? | JSON schema, required fields, length, language |
| Latency | How long does the user wait? | Response times, percentiles such as p95 |
| Cost per request | What does one answer cost in production? | Token usage, number of model calls |

For RAG (retrieval-augmented generation) applications, measure retrieval and generation separately. Is the answer wrong because the right document wasn't found — or because the model misrepresented it? Without that distinction, you end up optimizing the wrong component. For how these architectures fit together, see [LLM applications: RAG, MCP and agents](/en/articles/llm-applications-rag-mcp-agents/).

## How does automated evaluation work?

Three layers complement each other:

**1. Rule-based checks.** Anything that can be checked deterministically should be: Is the JSON valid? Are all required fields present? Does the answer cite a source? Does an unwanted phrase appear? These checks are fast, cheap and reliable.

**2. LLM-as-a-judge.** A second language model grades answers against clearly defined criteria, such as "Is every statement supported by the context?". This scales well, but it has limits:

- The judge can be wrong. It has known biases, such as favoring longer answers or answers from its own model.
- Vague criteria lead to vague scores. Yes/no questions or tightly defined scales work better.
- The judge itself needs calibrating: on a sample, do its verdicts agree with those of domain experts?

**3. Human review.** Domain experts review samples, calibrate the judge and decide the cases where automation is uncertain. Human judgment remains the reference point; automation simply makes it scale.

## Regression testing: what happens when the prompt or model changes?

In traditional projects, a regression suite keeps a change from breaking what already works. In AI applications this matters even more, because so much can change: the prompt, the model version, how documents are split (chunking), the embedding model, search parameters or tool descriptions.

What works in practice:

- **Evaluation in the CI/CD pipeline:** every change runs against the golden set. If a metric drops below the agreed threshold, nothing gets deployed.
- **Per-case comparison:** beyond the overall score, look at which cases improved and which got worse.
- **Versioning:** prompts, model versions and configuration are versioned so every result can be traced back.
- **Multiple runs:** because outputs vary, critical cases run several times. You measure stability, not a lucky hit.

## How do you test tool calls, guardrails and prompt injection?

As soon as an AI calls tools — an API, a database query, an MCP server — text output turns into action. The bar goes up:

- **Tool selection:** does the model call the right tool — and none when none is needed?
- **Parameters:** are the arguments correct and schema-compliant? This can be checked deterministically.
- **Permissions:** can the model only do what the current user is allowed to do? That belongs in the application, not in the prompt.
- **Guardrails:** are off-limits topics, personal data and risky actions reliably caught?

Then there is **adversarial testing**. Prompt injection — instructions hidden in user input or in documents — tops the OWASP Top 10 for LLM Applications. A test suite should include such attacks on purpose: direct attempts like "ignore all previous instructions", instructions hidden in uploaded files or web pages, and attempts to extract the system prompt or other users' data. Prompt injection cannot be fully prevented today. That makes tightly scoped permissions and human confirmation before critical actions all the more important.

## What should you monitor in production?

The golden set tells you about quality before release. In production, requests arrive that nobody anticipated. Useful monitoring covers:

- response times, error rates and cost per request,
- user feedback and abandoned conversations,
- automated checks on a sample of real requests,
- traces of every call: input, retrieved sources, tool calls, output — privacy-compliant and with clear retention periods.

Problem cases go back into the golden set, closing the loop between testing and operations. For more on this stage, read [AI in production: deployment and operations](/en/articles/ai-in-production-deployment-and-operations/).

## What does classic test methodology (ISTQB) bring to AI?

More than many people expect. The fundamentals of the ISTQB syllabus transfer well, with some adjustments:

| Classic concept | Applied to LLM applications |
|---|---|
| Test levels | Component test (prompt, retrieval, tool) → integration test (full chain) → system test (end to end) → acceptance by the business |
| Equivalence partitioning | Group requests by type, with representative cases from each class in the golden set |
| Boundary value analysis | Very long documents, empty inputs, mixed languages, ambiguous questions |
| Regression testing | Golden set rerun on every change to prompt, model or data |
| Test oracle | Instead of an exact expected result: criteria, reference answers, a judge and expert review |

The biggest difference lies in the test oracle: when there is no single correct result, how you evaluate becomes part of test design itself.

As an ISTQB Certified Tester (Foundation and Test Automation Engineer) working professionally since 2015 — including as an engineer at SAP and a consultant at Accenture — I approach LLM evaluation like any other quality assurance work: test design, automation and clear acceptance criteria, just with new tools for the oracle.

## Conclusion

LLM evaluation is not a nice-to-have; it is what allows an AI application to go to production in the first place. A golden set built from real cases, a few clear metrics, automated checks in the pipeline and monitoring in operation make quality measurable — and changes to prompts or models manageable. That is exactly the kind of work a [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) does.

Want to make the quality of your AI application measurable, or get an AI initiative safely into production? [See how I work](/en/forward-deployed-engineer/), or describe your project directly in the [project request form](/en/forward-deployed-engineer/#projekt) — you can also indicate a budget there.
