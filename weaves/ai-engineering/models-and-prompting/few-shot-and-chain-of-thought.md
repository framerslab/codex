---
id: 4dd0bcfa-c0a8-5d67-922b-e32dc89ae87b
slug: few-shot-and-chain-of-thought
title: Few-shot and step-by-step prompts
summary: '**Few-shot prompting** illustrates expected format and boundary decisions through a small set
  of worked input-output examples, while **chain-of-thought (CoT)** decomposition asks the model to emit
  intermediate steps...'
extractiveSummary: '**Few-shot prompting** illustrates expected format and boundary decisions through
  a small set of worked input-output examples, while **chain-of-thought (CoT)** decomposition asks the
  model to emit intermediate steps...'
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
  - ai-engineering/models-and-prompting/system-prompts-and-delimiters
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/models-and-prompting/structured-outputs-and-validation
  - ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates
  - ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Few-shot and step-by-step prompts

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Foundation models and prompting on [Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/few-shot-and-chain-of-thought/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/few-shot-and-chain-of-thought.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Few-shot prompting** illustrates expected format and boundary decisions through a small set of worked input-output examples, while **chain-of-thought (CoT)** decomposition asks the model to emit intermediate steps before a final answer. Both patterns supply concrete demonstrations or intermediate workspace when abstract rules alone leave gray areas.

## Core Rule

Start with a clear zero-shot prompt. When it misses the target, add balanced, diverse examples that cover edge cases and abstentions. Keep reasoning and the final answer in separate fields, so downstream code reads only the verdict.

## Key Steps

1. Establish a zero-shot baseline score on a small test set before adding extra prompt tokens.
2. Start with 3 to 5 representative examples, or one per label when there are more labels than that. Include an ambiguous boundary case, and an "unknown" case whose text does not say enough to decide.
3. Give each label the same number of examples, then try several example orders on the test set. Models can favor a label that appears often or near the end of the examples.
4. On standard chat models that have to apply rules in several steps, ask for a brief `reasoning` field before the `decision` field.
5. Measure accuracy, latency, and input/output token cost before keeping any added examples or step prompts.

## Watch Out

Putting the final answer field *before* the reasoning field in a JSON template defeats step-by-step decomposition in a model without hidden reasoning. Generation runs left to right, so the model commits to the answer first and the reasoning comes too late to inform it. Put brief reasoning before the verdict field when using CoT.

## Diagrams

![Four stacked illustrative stage tiles showing a progressive prompting workflow: Zero-shot (Direct), Few-shot (3 examples), Steps (Plan first), and Verify (Check rule).](./assets/diagrams/few-shot-and-chain-of-thought-picture-1.svg)

## Connections

- **Interactive lesson:** [Few-shot and step-by-step prompts on Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/few-shot-and-chain-of-thought/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/few-shot-and-chain-of-thought.md)
- **Previous in unit:** [System prompts and delimiters](./system-prompts-and-delimiters.md)
- **Next in unit:** [Structured outputs and JSON schemas](./structured-outputs-and-validation.md)
- **Builds on:** [System prompts and delimiters](../../ai-engineering/models-and-prompting/system-prompts-and-delimiters.md) — Few-shot examples go inside explicit delimiters under the system rubric, so the model can tell them apart from instructions.
- **Comes back in:** [LLM judges and regression CI gates](../../ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md) — The judge writes a brief rationale before its pass field, so the reasoning comes before the verdict.
- **Comes back in:** [Prompting, RAG, and fine-tuning](../../ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning.md) — Prompt and few-shot revisions are tested against the golden eval set first, before any fine-tuning.
