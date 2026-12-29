---
id: 0f4a8059-40da-5e29-a6ae-a48ec4255e55
slug: compute-optimal-chinchilla-scaling-laws
title: Compute-optimal Chinchilla scaling laws
summary: For a dense decoder-only transformer with `N` non-embedding parameters trained on `D` tokens
  (when sequence length `T` is modest relative to `d_model`), each matrix-multiply parameter participates
  in 1 multiply-add...
extractiveSummary: For a dense decoder-only transformer with `N` non-embedding parameters trained on `D`
  tokens (when sequence length `T` is modest relative to `d_model`), each matrix-multiply parameter participates
  in 1 multiply-add...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - pretraining-objectives-data-and-scaling-laws
tags:
- computing
- distilled-summary
- pretraining-objectives-data-and-scaling-laws
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Compute-optimal Chinchilla scaling laws

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Pretraining objectives, data, and scaling laws on [Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

For a dense decoder-only transformer with `N` non-embedding parameters trained on `D` tokens (when sequence length `T` is modest relative to `d_model`), each matrix-multiply parameter participates in 1 multiply-add (`2` FLOPs) during the forward pass and 2 multiply-adds (`4` FLOPs: one for activation gradients and one for weight gradients) during backpropagation. Baseline training compute therefore approximates `C ~= 6 * N * D` floating-point operations. Under activation checkpointing, intermediate activations are discarded during the forward pass and recomputed during backpropagation, trading stored activation tensor memory for additional forward recomputation FLOPs (roughly `+2 * N * D` for a full recomputed forward pass, or less under selective checkpointing).

## Core Rule

Estimate baseline dense pretraining FLOPs as `C ~= 6 * N * D` and add the FLOPs actually recomputed when activation checkpointing is enabled (roughly `+2 * N * D` for a full extra forward pass, and less under selective checkpointing), match each pilot run's learning-rate decay horizon to its exact token budget `D`, and include an explicit inference workload `D_infer` in `6 * N * D_train + 2 * N * D_infer` when optimizing combined lifecycle compute rather than fixed-budget training loss alone.

## Key Steps

1. Count non-embedding parameters `N` across attention and FFN layers and compute training FLOP budget `C = 6 * N * D`.
2. Run small iso-FLOP sweeps across several distinct compute budgets `C_1 < C_2 < ...`, holding `C` fixed across enough `(N, D)` pairs per budget to show a clear minimum and setting each run's cosine decay length equal to its own `D`.
3. Fit `L(N, D) = E + A / N^alpha + B / D^beta` (or fit parabolic minima per iso-FLOP curve) to estimate exponents `a` and `b`.
4. When using the full parametric fit `(A, B, alpha, beta)`, compute `N* = G * (C / 6)^a` and `D* = (1 / G) * (C / 6)^b` with `G = (alpha * A / (beta * B))^(1 / (alpha + beta))`; when fitting iso-FLOP curve minima directly, extrapolate the fitted power laws `N*(C) = c_N * C^a` and `D*(C) = c_D * C^b`.
5. When an inference workload `D_infer` is specified, evaluate combined lifecycle compute `6 * N * D_train + 2 * N * D_infer` across `(N, D_train)` pairs reaching the target loss to select `D_train / N`.

## Watch Out

Truncating a long cosine learning-rate schedule early when comparing runs of different token counts `D` keeps the learning rate artificially high at the end of shorter runs, biasing iso-FLOP fits away from the true loss minimum. Extrapolating `C ~= 6 * N * D` blindly to ultra-long contexts (`T >> d_model`) also undercounts the quadratic `O(L * T^2 * d_model)` attention FLOPs.

## Diagrams

![Left-to-right flowchart comparing three allocations at fixed compute C = 6 N D: Undertrained (large N, small D) leads to Higher loss at budget C; Chinchilla Frontier (N and D scaling as C^0.5) leads to Min loss at fixed C = 6 N D; and Overtrained (smaller N, larger D) leads to Higher loss at C with about 2N inference FLOPs per token.](./assets/diagrams/compute-optimal-chinchilla-scaling-laws-picture-1.svg)

## Connections

- **Interactive lesson:** [Compute-optimal Chinchilla scaling laws on Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws.md)
- **Previous in unit:** [Corpus filtering, deduplication, and data mixes](./corpus-filtering-deduplication-and-data-mixes.md)
- **Next in unit:** [Pretraining stability, LR schedules, and parallelism](./pretraining-stability-lr-schedules-and-parallelism.md)
- **Builds on:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — Chinchilla scaling laws model final pretraining next-token cross-entropy loss L(N, D) as a parametric function of parameter count N and token count D.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — The dense 6 * N * D FLOP approximation breaks down when T >> d_model because attention score and value matmuls scale quadratically as O(L * T^2 * d_model).
- **Comes back in:** [Prefill, decode, and KV cache accounting](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md) — The arithmetic intensity of decode uses the dense forward-pass estimate of about 2 * P FLOPs per token, multiplied by batch size B.
