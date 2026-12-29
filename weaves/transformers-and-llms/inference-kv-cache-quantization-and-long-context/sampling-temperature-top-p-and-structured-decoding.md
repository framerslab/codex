---
id: 505f2dd8-40fd-5ea9-b025-359b485884b9
slug: sampling-temperature-top-p-and-structured-decoding
title: Sampling, temperature, top-p, and structured decoding
summary: At each decode step, the language model outputs a raw logit vector `z` over vocabulary size `V`.
extractiveSummary: At each decode step, the language model outputs a raw logit vector `z` over vocabulary
  size `V`.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - inference-kv-cache-quantization-and-long-context
tags:
- computing
- distilled-summary
- inference-kv-cache-quantization-and-long-context
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Sampling, temperature, top-p, and structured decoding

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Inference, KV cache, quantization, and long context on [Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

At each decode step, the language model outputs a raw logit vector `z` over vocabulary size `V`. **Temperature scaling** divides logits by `T > 0` before softmax, `p_i = softmax(z / T)_i`: unless all logits are equal, values `T < 1` sharpen probability mass onto top tokens (converging to deterministic **greedy decoding**, `argmax_i z_i`, as `T -> 0+` when the maximum logit is unique, or uniform over tied maxima), `T = 1` keeps the model's trained distribution, and `T > 1` flattens the distribution and raises entropy.

## Core Rule

Apply sign-aware repetition penalties (`z / theta` if `z > 0` else `z * theta`), scale logits by `1 / T`, set grammar-disallowed logits to `-inf` before softmax, truncate to the smallest sorted prefix with cumulative mass `>= p` (or fixed `k`), and renormalize over surviving tokens before sampling.

## Key Steps

1. Constrain only the format that your code has to parse, and place the reasoning field before the answer field: in one study stricter format limits lowered scores on reasoning tasks, and an answer key written before the reason key removed the step-by-step reasoning.
2. Precompile the regex or JSON schema into a token mask index once, so decode steps look up allowed tokens by parser state rather than scanning all `V` vocabulary strings at runtime. An FSM table is enough for a regex; unbounded nesting also needs a parser stack. A rule outside the grammar, such as unique array items, needs a check on the finished output.
3. At each decode step, apply any sign-aware repetition penalty, scale logits by `1 / T` (for stochastic sampling with `T > 0`), and apply the precompiled grammar mask so disallowed tokens receive `-inf`.
4. Immediately after masking (and before `argmax` or `softmax`), verify that at least one token remains unmasked in the current parser state.
5. For deterministic decoding take explicit `argmax` (commonly exposed as `T = 0`), because in exact arithmetic any positive temperature `T > 0` gives every unmasked token a nonzero probability; for stochastic sampling apply `softmax` to the masked scaled logits and then truncate with `top-p` (for example `0.95`), retaining the top-1 surviving token even if its single probability already exceeds `p`.

## Watch Out

Implementing repetition penalty by dividing every previously seen logit by `theta > 1` regardless of sign backfires on negative logits: dividing `-2.0` by `1.2` produces `-1.67`, moving the penalized token closer to zero and raising its relative probability. Always branch on sign: divide positive logits by `theta` and multiply negative logits by `theta`.

## Diagrams

![Four sequential stage tiles showing: 1. Raw logits (z in R^V), 2. Temp + mask (z/T, FSM -inf), 3. Top-p cut (cum_p >= p), and 4. Renorm draw (sample next id).](./assets/diagrams/sampling-temperature-top-p-and-structured-decoding-picture-1.svg)

## Connections

- **Interactive lesson:** [Sampling, temperature, top-p, and structured decoding on Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding.md)
- **Previous in unit:** [Prefill, decode, and KV cache accounting](./prefill-decode-and-kv-cache-accounting.md)
- **Next in unit:** [Post-training quantization and speculative decoding](./post-training-quantization-and-speculative-decoding.md)
- **Builds on:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — Token sampling starts from the decoder's vocabulary-sized logit vector z over V entries and transforms scaled logits into a next-token probability distribution via softmax.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Finite-state-constrained decoding uses the causal mask's technique on vocabulary logits instead of attention scores: it writes -inf before softmax, so exp(-inf) = 0 gives each disallowed token exactly zero probability and the valid tokens share all of it.
