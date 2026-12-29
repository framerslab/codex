---
id: 2430c62c-1e1d-5d63-8e14-a7ae2ea9a89e
slug: streaming-ux-and-feedback-loops
title: Streaming UX and feedback loops
summary: '**AI product UX** designs around probabilistic outputs and multi-second generation times by
  **streaming text** as it is generated, surfacing progress states and citations clearly, providing **graceful
  fallbacks**, and...'
extractiveSummary: '**AI product UX** designs around probabilistic outputs and multi-second generation
  times by **streaming text** as it is generated, surfacing progress states and citations clearly, providing
  **graceful fallbacks**, and...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - safety-operations-and-ux
tags:
- ai-engineering
- computing
- distilled-summary
- quarry-school
- safety-operations-and-ux
relationships:
  prerequisites: &id001
  - ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing
  - ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Streaming UX and feedback loops

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Safety, operations, and AI UX on [Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**AI product UX** designs around probabilistic outputs and multi-second generation times by **streaming text** as it is generated, surfacing progress states and citations clearly, providing **graceful fallbacks**, and logging **explicit and implicit user feedback** to feed ongoing evaluation and iteration.

## Core Rule

Stream interactive text with tool progress and a cancel control. Design a fallback for timeouts and low-confidence answers. Log ratings and accept, edit, and retry events under one `trace_id`.

## Key Steps

1. Stream text over Server-Sent Events (SSE) and show a short status message ("Searching 4 docs") while retrieval or a tool call runs.
2. Provide a visible Cancel button, drafts that a person can edit before sending, and a fallback screen (such as showing retrieved source links directly when generation times out).
3. Show confidence cues and clickable source citations beside factual claims so users can inspect the underlying source snippets directly.
4. Record the user's actions (such as `copied`, `edited`, `retried`) and one final outcome for each turn, linked by `trace_id` alongside optional one-click feedback tags.
5. Sample high-edit and retried traces weekly, scrub PII, and promote recurring failure patterns into your golden eval suite.

## Watch Out

Streaming raw JSON straight into a UI component, or streaming text that has not cleared a strict safety check, can show a broken widget or disallowed text before it is taken back. Stream plain prose, and hold strict JSON until it is complete and valid. Hold text until it has passed whenever a strict check applies: a check that looks at one chunk at a time can miss a phrase that is split over two.

## Diagrams

![Illustrative line chart comparing example wait-to-first-text times in milliseconds across output lengths 100, 200, 300, and 400 tokens: Buffered rises linearly from 1200 to 2400, 3600, and 4800 ms, while Streamed time to first token stays at 350 ms.](./assets/diagrams/streaming-ux-and-feedback-loops-picture-1.svg)

## Connections

- **Interactive lesson:** [Streaming UX and feedback loops on Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops.md)
- **Previous in unit:** [Latency, caching, and routing](./latency-caching-and-model-routing.md)
- **Builds on:** [Latency, caching, and routing](../../ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing.md) — Streaming shows the first text early, while the prefill and decode work stays roughly the same.
- **Builds on:** [Golden sets and retrieval metrics](../../ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics.md) — Edited and retried traces are sampled, scrubbed of PII, and recurring failures join the golden eval suite.
