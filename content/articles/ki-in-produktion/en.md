---
title: "AI in production: deploying and operating AI applications"
description: "How to run AI in production: deployment, monitoring, cost control, security, GDPR and the EU AI Act — plus a go-live checklist for LLM applications."
slug: ai-in-production-deployment-and-operations
date: 2026-12-11
category: technologie
tags: [AI in production, LLMOps, MLOps, deployment, operations, Kubernetes, Forward Deployed Engineer]
---

**Running AI in production means deploying and operating an AI application so that it is reliable, secure, affordable and traceable — every day, not just on demo day.** That takes a reproducible deployment, monitoring of quality and cost, clear security and data protection rules, and a handover that lets your own team carry the system forward.

## Why is AI in production harder than regular software?

A traditional application is deterministic: same input, same output. An application built on a large language model (LLM) is not. Answers vary, the provider updates the model, and even a small prompt change can noticeably shift behavior.

On top of that come questions that classic software rarely raised:

- **Quality:** how do you notice that answers are getting worse?
- **Cost:** every request consumes tokens and therefore money, depending on usage and model.
- **Security:** natural-language input opens new attack paths, such as prompt injection.
- **Regulation:** the GDPR and the EU AI Act set requirements for data, transparency and traceability.

The discipline that handles all this is MLOps — and, for language models, increasingly LLMOps. At its core it is solid software engineering, extended by what makes AI different.

## What does a solid deployment look like?

The goal: every version can be built, tested, rolled out and, if needed, rolled back within minutes.

- **Containers:** the application runs in a Docker image with pinned dependencies. What works in staging works in production.
- **Orchestration:** Kubernetes handles scaling, restarts and health checks. Smaller applications often do fine on a simpler platform — what matters is that operations fit the size of the team.
- **CI/CD pipeline:** every commit automatically goes through linting, tests, build, evaluation of the AI's answers and deployment. Nothing reaches production by hand.
- **Staged rollout:** a new version first reaches a small share of users (canary) or runs alongside the old one (blue-green). The rest follows once the metrics look right.
- **Feature flags:** switch AI features on or off without redeploying — for example for a single department.
- **Rollback:** one click, or automatic when post-deployment smoke tests fail.

## Treat models and prompts as versioned artifacts

In an AI application, code explains only part of the behavior. The model version, the prompts, parameters such as temperature and, for RAG systems, the document index matter just as much. All of it should be versioned like code:

- **Pinned model versions** instead of an alias the provider silently changes.
- **Prompts in the repository**, with review and change history — not in a database someone edits on the side.
- **Per-environment configuration:** development, staging and production clearly separated.
- **Evaluation before every change:** a new model or an edited prompt has to pass the same test suite as the previous version.

How to build those test suites is covered in [LLM evaluation and testing](/en/articles/llm-evaluation-and-testing/).

## What should you monitor in operation?

Monitoring and observability show what the application is actually doing. For AI, CPU and memory are not enough.

| Area | What you measure | Why |
|---|---|---|
| Availability | error rates, timeouts, model provider outages | catch incidents before users report them |
| Latency | response time, time to first token | day-to-day adoption depends heavily on it |
| Usage and cost | tokens per request, per user, per feature | stay on budget, spot outliers |
| Answer quality | samples, automated scoring, user feedback | detect gradual degradation |
| Drift | how inputs and outputs change over time | new topics, new data, changed model behavior |
| Security | suspicious inputs, rejected tool calls | notice abuse early |

Tracing is key: every request should be traceable from input through retrieval and the model call to the final answer. And every metric needs a threshold and a person who responds when the alert fires.

## How do you keep costs under control?

The cost of an AI application grows with usage. Without guardrails, problems often surface only with the monthly invoice. Proven levers:

- **Right-size the model:** not every task needs the largest one. Classification or extraction often works with a smaller, cheaper model.
- **Caching:** don't recompute recurring requests or the static parts of a prompt.
- **Limit context:** send only the relevant documents, not everything that is available.
- **Limits:** caps per user, per request and per day, plus budget alerts at the provider.
- **Transparency:** track cost per feature so you know which use case pays for itself.

## Security: what is different with AI?

The fundamentals still apply: secrets such as API keys belong in a secret store, never in code, and access rights follow the principle of least privilege. AI adds its own risks:

- **Prompt injection:** crafted inputs or documents try to make the model do something else. Countermeasures: check inputs and outputs, give the model only the tools it needs, and require confirmation for critical actions.
- **Permissions in retrieval:** a RAG system must only return documents the current user is allowed to see.
- **Tool calls and agents:** write actions in other systems need tight boundaries and logging.
- **Audit logs:** who asked what and when, which sources were used, which action was triggered?

For architectures with RAG, MCP and agents, see [LLM applications: RAG, MCP and agents](/en/articles/llm-applications-rag-mcp-agents/).

## Data protection and the EU AI Act

As soon as personal data is processed, the GDPR applies. In practice that means:

- **Data minimization:** send the model only the data the task needs; pseudonymize where possible.
- **Location:** prefer hosting and model providers that process data in the EU, and sign data processing agreements.
- **Retention and deletion:** define how long inputs, outputs and logs are kept — and automate deletion.
- **Training:** clarify contractually whether the provider uses your data to train its models.

The EU AI Act adds requirements that depend on the risk class of the application. Typical topics are technical documentation, logging, human oversight and transparency towards users, such as telling them they are interacting with an AI. Much of this can be built in technically from day one. The legal assessment belongs with your legal and data protection team; this article is not legal advice.

## Documentation, runbooks and handover

A solution is only truly in production when your team can run it without the person who built it. That requires:

- **Architecture documentation:** components, data flows, external dependencies, decisions and the reasons behind them.
- **Runbooks:** what to do when the model provider goes down, costs spike or quality drops — step by step, with no room for guesswork.
- **Ownership:** who receives alerts, who decides on model changes, who maintains prompts and test cases?
- **Knowledge transfer:** pair programming, joint deployments and reviews until your team runs the pipeline on its own.

This is exactly where a [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) works: inside the client team, until the solution runs reliably and the know-how stays in-house.

## Go-live checklist for AI applications

- Docker image and deployment reproducible, CI/CD pipeline fully automated
- Rollback tested, smoke tests after every deployment
- Model version, prompts and configuration versioned
- Evaluation test suite passing, results documented
- Monitoring for errors, latency, tokens, cost and quality, with alerts
- Budget caps and rate limits in place
- Secrets in a secret store, least-privilege access
- Prompt injection safeguards in place, retrieval permissions verified
- Audit logs active, retention periods and deletion automated
- Data processing agreements signed, EU hosting where required
- Transparency notices and human oversight implemented where required
- Runbooks written, owners named, team onboarded
- Staged rollout planned, feature flags ready

## Conclusion

AI in production is less about the model and more about discipline: reproducible deployment, measurable quality, controlled cost, security and data protection from the start — and a handover that makes your team independent. Settling these points before go-live saves you expensive surprises afterwards.

I have been building distributed systems since 2015, including as an engineer at SAP and a consultant at Accenture, and I run my own products in production. As a Certified Kubernetes Application Developer (CKAD) and ISTQB-certified Test Automation Engineer, I take AI applications all the way to stable operation as a freelance Forward Deployed Engineer.

Want to get an AI application into production? [See how I work](/en/forward-deployed-engineer/) or describe your project directly in the [project request form](/en/forward-deployed-engineer/#projekt), where you can also share your budget.
