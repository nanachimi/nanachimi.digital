---
title: "How to find and prioritize AI use cases: discovery with a Forward Deployed Engineer"
description: "How a Forward Deployed Engineer finds, evaluates and prioritizes AI use cases in a company: criteria, simple scoring, a data check and success criteria."
slug: how-to-find-and-prioritize-ai-use-cases
date: 2026-12-11
category: digitalisierung
tags: [AI use cases, discovery, Forward Deployed Engineer, AI consulting, AI integration]
---

**Good AI use cases aren't found in a meeting room. They are found in a company's daily work: wherever people handle the same kind of text, documents or data over and over again.** A Forward Deployed Engineer (FDE) studies that work on site, scores each candidate use case on value, feasibility, data and risk, and only then prioritizes — before a single line of code is written.

## Why discovery comes before development

Many AI projects start with a technology rather than a problem: "We should be doing something with language models." The result is often a demo that impresses everyone and changes nothing about how work actually gets done.

Discovery flips the order. First you establish which task should get better, for whom, and how you'll know it worked. Only then do you decide whether AI — or something simpler — is the right answer.

This isn't process for its own sake. It is risk reduction: a poorly chosen use case costs weeks of development; a well-chosen one saves them.

## How do you find AI use cases in a company?

The best leads come from the people doing the work, not from strategy decks. Approaches that work:

- **Shadow the work:** spend a few hours alongside customer service, back office or sales and watch how cases are really handled.
- **Ask about repetition:** "Which task do you do the same way every day?" and "Where do you copy information from one system into another?"
- **Look for bottlenecks:** Where do cases pile up? Where are customers or colleagues waiting for an answer?
- **Look at documents and inboxes:** incoming email, forms, contracts, tickets — with permission and with data protection in mind.
- **Map the system landscape:** What data lives where, and which interfaces already exist?

Typical AI candidates are tasks built on unstructured text: classifying and routing requests, extracting information from documents, drafting answers from internal knowledge sources, summarizing long case histories. AI is a poorer fit for tasks that need exact calculations, or where every mistake has serious consequences and nobody can check the output.

## What makes a good AI use case?

A strong AI use case meets several conditions at once:

1. **Clear value:** the task is frequent, takes noticeable time or delays something that matters.
2. **Technical feasibility:** current language models handle it well enough — which you can test quickly with real examples.
3. **Available data:** the information is accessible, usable and allowed to be processed.
4. **Manageable risk:** errors can be spotted and corrected, for example because a person reviews the output before it goes out.
5. **Integration:** the solution fits into existing systems and workflows instead of becoming yet another tool on the side.
6. **Measurability:** it's clear how you'll tell, after go-live, whether things actually improved.

## A simple scoring model for prioritization

A simple table is usually all you need. Each use case gets 1 to 5 points per criterion, with risk and effort scored so that a higher number always means "better".

| Criterion | Key question | Score (1–5) |
|---|---|---|
| Value | How much time, quality or customer satisfaction is at stake? | 5 = very high |
| Feasibility | Does a model handle the task well on real examples? | 5 = clearly yes |
| Data | Is the data accessible, clean and legally usable? | 5 = usable right away |
| Risk | How easily can errors be caught and handled? | 5 = very easily |
| Effort | How much integration and operations work is involved? | 5 = little |

The conversation about the scores matters more than the exact numbers. When the business team and IT rate the same use case very differently, that's a signal to dig deeper.

One rule keeps the list honest: a use case with a very weak score on data or risk doesn't move to the top, however attractive the value looks. You'll often end up starting with a use case of moderate value and high feasibility. That's intentional: a first success in production builds trust — and the technical foundation for more ambitious use cases.

## Don't skip the data check

Most surprises in AI projects are data surprises. Before any decision, you want answers to these questions:

- **Where does the data live?** In the ERP, a document management system, email inboxes, spreadsheets on a network drive?
- **How do you get to it?** Is there an API, an export — or only manual access?
- **How good is it?** Complete, current and consistent — or full of duplicates and free text?
- **What may be processed?** Personal data, trade secrets, GDPR and internal policies — which in turn determine which models and hosting locations are an option.
- **Are there examples with known outcomes?** Cases that have already been handled are valuable, because they let you measure the AI's quality later.

A quick test on a few dozen real examples usually tells you more than any assumption on a slide.

## Define success criteria before you build

Before development starts, write down how success will be measured. Good success criteria are concrete and verifiable, for example:

- the share of requests classified correctly, measured on a fixed test set,
- handling time per case before and after rollout,
- the share of AI drafts accepted without substantive changes,
- hard limits that must never be crossed — for example: no answer without a cited source.

These criteria later become the basis for [evaluation and testing](/en/articles/llm-evaluation-and-testing/). Without them, every discussion about quality comes down to gut feeling.

## Who needs to be at the table?

Use cases rarely fail for purely technical reasons. Far more often, someone important was brought in too late. During discovery, these roles should have a say:

- **the business team:** the people who do the work today and will use the solution tomorrow,
- **the accountable manager:** decides on priority and resources,
- **IT and operations:** know the systems, interfaces and security requirements,
- **data protection and, where applicable, the works council:** involve them early, not just before go-live,
- **information security:** especially with sensitive data or external model providers.

## Common discovery mistakes

- **Starting with the technology:** "We need a chatbot" is not a use case.
- **Starting too big:** a use case that spans five departments and three systems is rarely a good first project.
- **Only talking to management:** people who don't do the work underestimate the exceptions.
- **Assuming the data instead of checking it:** "We have the data" often means: somewhere, in some format.
- **No success criteria:** then nobody can make a clean call after the pilot on whether to continue.
- **AI at any cost:** sometimes a rule, a better form or an interface is the simpler and more robust solution.

## What a discovery phase delivers

Discovery is done when a well-founded decision is possible. Typical outputs:

1. **A prioritized list of use cases**, with scores and rationale.
2. **A description of the chosen use case:** current process, target process, systems and interfaces involved.
3. **A data assessment:** sources, access paths, quality, legal constraints.
4. **Success criteria and a first test set** built from real examples.
5. **Known risks and open questions**, each with an owner.
6. **A proposal for the next step:** usually an [AI prototype with real data](/en/articles/ai-prototype-with-real-data/) — and sometimes the honest recommendation not to start with AI (yet).

## Conclusion

Good AI use cases come from looking closely: understanding the work on site, assessing value, feasibility, data and risk without wishful thinking, and defining success up front. That is exactly where a [Forward Deployed Engineer](/en/articles/what-is-a-forward-deployed-engineer/) comes in — combining AI consulting with development, and then taking the chosen use case all the way to production.

I have been building software systems for large organizations since 2015, including as an engineer at SAP and a consultant at Accenture. Want to find out which AI use case is really worth it for your company? [Here's how I work as a freelance Forward Deployed Engineer](/en/forward-deployed-engineer/) — or [describe your project directly in the request form](/en/forward-deployed-engineer/#projekt), where you can also indicate a budget.
