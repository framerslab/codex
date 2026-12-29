---
id: ee375756-1931-5c9f-8288-342419d32891
slug: system-prompts-and-delimiters
title: System prompts and delimiters
summary: A **system prompt** defines the stable role, rules, output contract, and refusal boundaries for
  an application, while **delimiters** mark exact start and end boundaries around variable user text or
  retrieved documents.
extractiveSummary: A **system prompt** defines the stable role, rules, output contract, and refusal boundaries
  for an application, while **delimiters** mark exact start and end boundaries around variable user text
  or retrieved documents.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - models-and-prompting
tags:
- ai-engineering
- computing
- distilled-summary
- models-and-prompting
- quarry-school
relationships:
  prerequisites: &id001
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/models-and-prompting/few-shot-and-chain-of-thought
  - ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly
  - ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks
  - ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# System prompts and delimiters

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Foundation models and prompting on [Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/system-prompts-and-delimiters/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/system-prompts-and-delimiters.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **system prompt** defines the stable role, rules, output contract, and refusal boundaries for an application, while **delimiters** mark exact start and end boundaries around variable user text or retrieved documents. Storing prompts as versioned, structured templates separates policy instructions from per-request user data and makes template edits trackable.

## Core Rule

Put stable policy, definitions, and output rules in the system message, and wrap every variable input in explicit delimiters. Give each prompt template a version, and log it with every call.

## Key Steps

1. State the task goal, exact label definitions, and explicit abstention rule (what to say when information is missing) in the system prompt.
2. Place static instructions and reference rubrics at the start of the prompt and variable user input at the end.
3. Wrap untrusted text, logs, or retrieved chunks inside clear delimiters such as triple quotes or named tags, escaping any matching delimiter tokens inside the payload.
4. Replace vague requests like "be concise" with testable constraints such as "two sentences maximum, plain ASCII only".
5. Give each revision of a template its own version string (for example `triage-v1.3`) and emit it on every trace record.

## Watch Out

Stuffing contradictory instructions into a sprawling system prompt (for example, demanding both "never refuse a user" and "only answer from provided text") leaves the model with two rules it cannot both follow when the text holds no answer. Audit system prompts for conflicts and specify priority order explicitly.

## Diagrams

![Top-down flowchart showing System rules flowing into Task rubric, then Delimited data, then User request, and finally Model reply.](./assets/diagrams/system-prompts-and-delimiters-picture-1.svg)

## Connections

- **Interactive lesson:** [System prompts and delimiters on Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/system-prompts-and-delimiters/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/system-prompts-and-delimiters.md)
- **Previous in unit:** [Tokenization, context, and sampling](./how-llms-tokenize-and-generate.md)
- **Next in unit:** [Few-shot and step-by-step prompts](./few-shot-and-chain-of-thought.md)
- **Builds on:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — When a request outgrows its token budget, older conversation messages are dropped before the system message.
- **Comes back in:** [Few-shot and step-by-step prompts](../../ai-engineering/models-and-prompting/few-shot-and-chain-of-thought.md) — Few-shot examples go inside explicit delimiters under the system rubric, so the model can tell them apart from instructions.
- **Comes back in:** [RAG reranking and context assembly](../../ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md) — Each selected chunk goes into the prompt inside delimited blocks that carry its chunk ID.
- **Comes back in:** [Prompt injection and OWASP risks](../../ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks.md) — Delimiters mark where untrusted data begins and ends, but they do not stop a determined attacker.
- **Comes back in:** [Latency, caching, and routing](../../ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing.md) — A system prompt that stands unchanged at the start of every request can be reused from the prompt cache.
