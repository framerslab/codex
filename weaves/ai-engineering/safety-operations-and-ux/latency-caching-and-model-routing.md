---
id: 18e553fd-2346-5776-90e4-566a53a352c0
slug: latency-caching-and-model-routing
title: Latency, caching, and routing
summary: Serving foundation models balances two distinct latency phases (first, **time to first token
  (TTFT)** driven by network round-trip, queueing, and prompt prefill; second, **decode throughput** in
  tokens per second...
extractiveSummary: Serving foundation models balances two distinct latency phases (first, **time to first
  token (TTFT)** driven by network round-trip, queueing, and prompt prefill; second, **decode throughput**
  in tokens per second...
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
  - ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  - ai-engineering/models-and-prompting/system-prompts-and-delimiters
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Latency, caching, and routing

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Safety, operations, and AI UX on [Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Serving foundation models balances two distinct latency phases (first, **time to first token (TTFT)** driven by network round-trip, queueing, and prompt prefill; second, **decode throughput** in tokens per second driven by memory bandwidth) against per-token API spend. Four techniques target different parts of that profile: **prompt caching** reuses KV states for identical static prefixes, **model routing cascades** assign routine and complex requests to different model tiers, **quantization** stores self-hosted weights in lower-bit integers, and structured **trace observability** records per-span latency, token counts, cache hits, and spend.

## Core Rule

Keep the static start of the prompt unchanged, and limit output length. Route routine traffic to a small model that passes your evals, and escalate the rest. Log latency, tokens, cache hits, and cost for each step.

## Key Steps

1. Measure TTFT, inter-token latency (time per output token), and p95 total duration separately for every endpoint.
2. Move dynamic timestamps, request IDs, and user text to the end of the prompt so the static leading prefix stays byte-identical and eligible for prompt caching.
3. Benchmark a small model against your large model on your golden eval set to measure which query slices meet your accuracy threshold on the small tier.
4. Add an escalation cascade: if the small model's answer fails a quality check or comes with low confidence, automatically retry on the large model.
5. Emit structured trace records (`trace_id`, `prompt_version`, `model`, `in_tokens`, `cached_tokens`, `out_tokens`, `ttft_ms`, `cost_usd`) for every call.

## Watch Out

Placing a per-request timestamp like `Current time: 2026-12-09T19:45:02Z` near the start of the system prompt ends prompt cache reuse at that point, for everything after it. Put the timestamp in the trailing user message instead, or use only the date if that is enough.

## Diagrams

![Illustrative bar chart comparing example cost in cents per 1,000 queries across three serving setups: All-large at 450 cents, Cached at 210 cents, and Routed at 95 cents.](./assets/diagrams/latency-caching-and-model-routing-picture-1.svg)

## Connections

- **Interactive lesson:** [Latency, caching, and routing on Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing.md)
- **Previous in unit:** [Guardrails and NIST AI RMF](./guardrails-and-nist-ai-rmf.md)
- **Next in unit:** [Streaming UX and feedback loops](./streaming-ux-and-feedback-loops.md)
- **Builds on:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — Output tokens cost more than input tokens and set the decode time, so the reply gets a token cap.
- **Builds on:** [System prompts and delimiters](../../ai-engineering/models-and-prompting/system-prompts-and-delimiters.md) — A system prompt that stands unchanged at the start of every request can be reused from the prompt cache.
- **Comes back in:** [Streaming UX and feedback loops](../../ai-engineering/safety-operations-and-ux/streaming-ux-and-feedback-loops.md) — Streaming shows the first text early, while the prefill and decode work stays roughly the same.
