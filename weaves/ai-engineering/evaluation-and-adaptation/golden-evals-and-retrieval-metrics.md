---
id: 3dd30610-898e-582e-8450-f75b09ea07d1
slug: golden-evals-and-retrieval-metrics
title: Golden sets and retrieval metrics
summary: An **evaluation harness** scores an AI system automatically on a versioned **golden dataset**
  of representative queries, tricky edge cases, and expected behaviors.
extractiveSummary: An **evaluation harness** scores an AI system automatically on a versioned **golden
  dataset** of representative queries, tricky edge cases, and expected behaviors.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - evaluation-and-adaptation
tags:
- ai-engineering
- computing
- distilled-summary
- evaluation-and-adaptation
- quarry-school
relationships:
  prerequisites: &id001
  - ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates
  - ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Golden sets and retrieval metrics

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Evaluation and model adaptation on [Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An **evaluation harness** scores an AI system automatically on a versioned **golden dataset** of representative queries, tricky edge cases, and expected behaviors. Running deterministic code assertions alongside retrieval metrics like **Recall@k** and **Mean Reciprocal Rank (MRR)** lets teams compare a prompt, model, or code change with the last version before shipping.

## Core Rule

Build a versioned golden set from real user traffic and failures. Run deterministic schema, tool, and retrieval checks (`Recall@k`, `MRR`) first. Report results for each slice as well as the average.

## Key Steps

1. Collect 20 to 50 real inputs spanning common queries, edge cases, multi-hop questions, and unanswerable abstention prompts.
2. Label each example with expected JSON keys, expected tool calls, relevant `doc_id` targets, or concise binary pass criteria.
3. Run deterministic code assertions first (valid schema, the expected tool and its arguments, exact matches).
4. Score the retriever on its own with Recall@k and MRR, using only the queries that have a relevant document. Score the unanswerable ones by whether the system abstains, because Recall@k is undefined when nothing is relevant.
5. Run the whole suite after each prompt, model, or retrieval change, and compare each slice with the last version.

## Watch Out

Iterating prompts repeatedly against the exact same small eval set until it hits 100 percent risks test-set overfitting: prompts can fit the quirks of those examples and do worse on unseen user traffic. Hold out a fresh slice of recent production logs that prompt authors never inspect during tuning.

## Diagrams

![Table listing evaluation metrics (Schema, Recall@5, MRR, Grounded) with what each metric checks (schema conformance, top-5 hits, first hit rank, cited claims) and what each measures (schema validation pass rate, share of all relevant documents found in the top 5, mean reciprocal rank, support rate).](./assets/diagrams/golden-evals-and-retrieval-metrics-picture-1.svg)

## Connections

- **Interactive lesson:** [Golden sets and retrieval metrics on Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics.md)
- **Next in unit:** [LLM judges and regression CI gates](./llm-as-judge-and-ci-gates.md)
- **Builds on:** [Citations and groundedness checks](../../ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks.md) — Citation checks on the generated claims are scored apart from Recall@k and MRR, which measure retrieval.
- **Comes back in:** [LLM judges and regression CI gates](../../ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md) — CI runs the eval suite, blocks on a failed deterministic check, and compares the judge's verdicts with the baseline case by case.
- **Comes back in:** [Streaming UX and feedback loops](../../ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops.md) — Edited and retried traces are sampled, scrubbed of PII, and recurring failures join the golden eval suite.
