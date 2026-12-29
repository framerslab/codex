---
id: fff4f016-a5c8-5d90-b59a-c28faca6b981
slug: structured-outputs-and-validation
title: Structured outputs and JSON schemas
summary: '**Structured outputs** enforce a machine-readable **JSON Schema** on a foundation model''s response
  so downstream code receives typed fields instead of free-form prose.'
extractiveSummary: '**Structured outputs** enforce a machine-readable **JSON Schema** on a foundation
  model''s response so downstream code receives typed fields instead of free-form prose.'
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
  - ai-engineering/models-and-prompting/few-shot-and-chain-of-thought
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks
  - ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling
  - ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Structured outputs and JSON schemas

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Foundation models and prompting on [Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/structured-outputs-and-validation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/structured-outputs-and-validation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Structured outputs** enforce a machine-readable **JSON Schema** on a foundation model's response so downstream code receives typed fields instead of free-form prose. Pairing schema-constrained decoding with client-side validation and bounded error-feedback retries separates syntax enforcement, domain checks, and fallback routing into explicit steps.

## Core Rule

Decode against a strict JSON Schema (`additionalProperties: false`) and make uncertain fields nullable. Check for refusals and truncation, catch parse and domain errors separately, and cap repair retries at a small number.

## Key Steps

1. Define a tight JSON Schema with `required` keys, `enum` lists for closed categories, and `additionalProperties: false`.
2. Allow `null` on any field that may be absent from the source text, and list `null` in its `enum` if it has one. An explicit `"unknown"` enum value also works.
3. Turn on the provider's native structured-output or grammar-constrained mode, with a low temperature where the model accepts one.
4. Check for a refusal or a cut-off reply first. Then parse the raw response inside `try ... except json.JSONDecodeError`, and validate domain rules such as date bounds or sum totals in application code.
5. On a validation failure, append the exact validator error and retry up to 2 times; if retries exhaust, route to a fallback action or human queue.

## Watch Out

Assuming constrained JSON decoding makes outputs factually accurate or immune to truncation. The grammar does not add the closing braces after `max_tokens` cuts the stream off, and it cannot verify that a valid-looking date or number came from the input document. Check for a refusal and for the API's stop reason (`finish_reason` in OpenAI's Chat Completions, `stop_reason` in Anthropic's Messages), then compare the values with the source.

## Diagrams

![Sequence diagram between App, LLM, and SchemaVal. App sends Prompt plus JSON schema to LLM, receives a JSON candidate, asks SchemaVal to validate fields, receives Error: bad date, sends Retry with error back to LLM, receives Revised JSON, asks SchemaVal to validate the revised fields, and receives Valid payload.](./assets/diagrams/structured-outputs-and-validation-picture-1.svg)

## Connections

- **Interactive lesson:** [Structured outputs and JSON schemas on Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/structured-outputs-and-validation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/structured-outputs-and-validation.md)
- **Previous in unit:** [Few-shot and step-by-step prompts](./few-shot-and-chain-of-thought.md)
- **Builds on:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — Grammar-constrained decoding is paired with a low temperature where the model accepts one.
- **Comes back in:** [Citations and groundedness checks](../../ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks.md) — Structured claim-and-citation pairs let application code catch a missing or unknown source ID before the answer is shown.
- **Comes back in:** [Function schemas and tool calling](../../ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling.md) — A tool definition carries a JSON Schema for its parameters, and code checks the argument values before a function runs.
- **Comes back in:** [LLM judges and regression CI gates](../../ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md) — The judge replies under a strict JSON Schema, so that CI can parse its verdict.
