---
id: dd16c429-e8c6-5e5d-aa3e-72dbd327aee7
slug: prompting-rag-and-fine-tuning
title: Prompting, RAG, and fine-tuning
summary: 'Adapting a foundation model follows an escalating ladder: **prompting** steers behavior with
  zero training, **RAG** (or a **live tool lookup** for real-time structured records such as inventory
  or pricing) injects...'
extractiveSummary: 'Adapting a foundation model follows an escalating ladder: **prompting** steers behavior
  with zero training, **RAG** (or a **live tool lookup** for real-time structured records such as inventory
  or pricing) injects...'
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
  - ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates
  - ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly
  - ai-engineering/models-and-prompting/few-shot-and-chain-of-thought
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Prompting, RAG, and fine-tuning

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Evaluation and model adaptation on [Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Adapting a foundation model follows an escalating ladder: **prompting** steers behavior with zero training, **RAG** (or a **live tool lookup** for real-time structured records such as inventory or pricing) injects fresh external facts at query time, and **fine-tuning** trains the model on examples (**supervised fine-tuning (SFT)**) or on pairs of a better and a worse answer (**DPO**), often through small **LoRA** adapters, for a set style or format, or to teach a smaller model a task.

## Core Rule

Try prompting first, and use RAG or tool lookups when the task needs external facts. Choose fine-tuning when evals still show a gap in behavior or cost and you have a checked training dataset.

## Key Steps

1. Inspect eval failures and test whether targeted prompt or few-shot revisions resolve the gap against the golden eval set first (for example, clearer instructions, output schemas, or boundary rules).
2. If the failures come from missing facts, improve retrieval or add a live lookup, and run the suite again.
3. If persistent behavioral gaps (wrong format, tone, domain notation, or cost-distillation targets) remain after prompt iteration (and retrieval iteration where needed), curate hundreds to thousands of checked, deduplicated `(input, ideal_output)` examples (labeling them, or logging and pruning the outputs of a prompt that already works) before running SFT, with or without LoRA.
4. Use preference tuning (such as DPO over chosen vs rejected pairs) when you want to steer tone, helpfulness, or completeness beyond SFT.
5. Evaluate every fine-tuned checkpoint on both the target task eval set and a general-capability regression set (covering general knowledge, reasoning, and safety refusals) to measure score shifts against the base model.

## Watch Out

Fine-tuning a model on messy, unverified logs or trying to memorize volatile catalog prices into weights. Wrong training pairs can lower accuracy on the task you train for, and baked-in facts go stale when a price or policy changes.

## Diagrams

![Top-down decision flowchart: Gap in evals goes to Prompt fix?; yes goes to Refine prompt; no goes to Missing facts?; yes goes to Improve RAG or tool lookup; no goes to Persistent gap + verified data?; yes goes to Fine-tune (SFT, often with LoRA), and no goes to Collect data or revisit evals.](./assets/diagrams/prompting-rag-and-fine-tuning-picture-1.svg)

## Connections

- **Interactive lesson:** [Prompting, RAG, and fine-tuning on Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning.md)
- **Previous in unit:** [LLM judges and regression CI gates](./llm-as-judge-and-ci-gates.md)
- **Builds on:** [LLM judges and regression CI gates](../../ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md) — Each fine-tuned checkpoint is scored against the base model to catch a regression, as a CI gate compares a candidate with its baseline.
- **Builds on:** [RAG reranking and context assembly](../../ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md) — Missing or changing facts are fixed by better RAG retrieval or a live lookup, with no retraining.
- **Builds on:** [Few-shot and step-by-step prompts](../../ai-engineering/models-and-prompting/few-shot-and-chain-of-thought.md) — Prompt and few-shot revisions are tested against the golden eval set first, before any fine-tuning.
