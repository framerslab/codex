---
id: 86351c87-297c-52bd-91a5-3b9f126f13e5
slug: llm-as-judge-and-ci-gates
title: LLM judges and regression CI gates
summary: '**LLM-as-judge** grades open-ended properties (such as faithfulness, helpfulness, or tone) using
  a separate model guided by a concrete binary or narrow rubric.'
extractiveSummary: '**LLM-as-judge** grades open-ended properties (such as faithfulness, helpfulness,
  or tone) using a separate model guided by a concrete binary or narrow rubric.'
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
  - ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics
  - ai-engineering/models-and-prompting/structured-outputs-and-validation
  - ai-engineering/models-and-prompting/few-shot-and-chain-of-thought
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning
  - ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# LLM judges and regression CI gates

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Evaluation and model adaptation on [Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**LLM-as-judge** grades open-ended properties (such as faithfulness, helpfulness, or tone) using a separate model guided by a concrete binary or narrow rubric. Before relying on a judge inside **CI regression gates**, engineers calibrate it against human-labeled examples to measure agreement and test for position, verbosity, and self-preference biases.

## Core Rule

Write binary rubrics with one criterion per judge. Measure the judge's true-positive and true-negative rates against human labels before you trust it. Swap the order in pairwise comparisons. Block merges on failed deterministic checks or a statistically clear regression.

## Key Steps

1. Split grading into single-criterion binary checks (for example `faithful: pass/fail`, `addresses_question: pass/fail`) rather than one overloaded 1-to-10 score.
2. Hand-label 50 to 100 diverse model outputs, at least 30 percent of them failures. Use most of them to bring the judge into line with the human labels. Keep about a fifth aside to measure it, and make sure that this part holds both passes and failures.
3. Give the judge a strict JSON Schema for its output, with a brief `rationale` before `pass`, so that CI can parse the verdict, and `T = 0` where the model accepts it. Verdicts can still flip between runs, so grade each output an odd number of times and take the majority. Compute agreement, true-positive rate (TPR), and true-negative rate (TNR) from the majority verdicts, and use the same rule in CI.
4. For A/B pairwise judging, run both `(A, B)` and `(B, A)` orders and record any comparison whose winner flips under the swapped order as a tie rather than a win.
5. Run the suite in CI and block the release when a deterministic check fails. For the judge's verdicts, take the candidate's result minus the baseline's on each case (1 for pass, 0 for fail). With mean difference `d` and standard deviation `s` over `n` independent cases, block when `d + 1.96 * s / sqrt(n)` is below 0: the 95 percent interval then lies wholly on the worse side. The formula needs a good number of cases whose verdict changed; with only a few, add cases or use an exact paired test. A real drop can also stay inside the margin of a small suite.

## Watch Out

Trusting a judge score without calibrating it against human labels can hide a lenient judge that passes most of the outputs a human would reject. Include deliberate failure cases in calibration and track true-negative rate (how often the judge flags human-rejected outputs on the calibration set).

## Diagrams

![Top-down flowchart: Prompt change flows to Run golden set, then decision Code checks pass?; no goes to Block release, while yes goes to Calibrated judge, then decision Statistically clear regression vs baseline?; yes goes to Block release and no goes to Merge change.](./assets/diagrams/llm-as-judge-and-ci-gates-picture-1.svg)

## Connections

- **Interactive lesson:** [LLM judges and regression CI gates on Quarry School](https://quarry.school/courses/ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md)
- **Previous in unit:** [Golden sets and retrieval metrics](./golden-evals-and-retrieval-metrics.md)
- **Next in unit:** [Prompting, RAG, and fine-tuning](./prompting-rag-and-fine-tuning.md)
- **Builds on:** [Golden sets and retrieval metrics](../../ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics.md) — CI runs the eval suite, blocks on a failed deterministic check, and compares the judge's verdicts with the baseline case by case.
- **Builds on:** [Structured outputs and JSON schemas](../../ai-engineering/models-and-prompting/structured-outputs-and-validation.md) — The judge replies under a strict JSON Schema, so that CI can parse its verdict.
- **Builds on:** [Few-shot and step-by-step prompts](../../ai-engineering/models-and-prompting/few-shot-and-chain-of-thought.md) — The judge writes a brief rationale before its pass field, so the reasoning comes before the verdict.
- **Comes back in:** [Prompting, RAG, and fine-tuning](../../ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning.md) — Each fine-tuned checkpoint is scored against the base model to catch a regression, as a CI gate compares a candidate with its baseline.
- **Comes back in:** [Guardrails and NIST AI RMF](../../ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf.md) — A guardrail is tested on valid requests as well as attacks, as a judge is calibrated on both passes and failures.
