---
id: 847e65cb-f71f-5ba2-ae70-9c8af9a5a2ea
slug: post-training-quantization-and-speculative-decoding
title: Post-training quantization and speculative decoding
summary: '**Post-training quantization (PTQ)** maps FP16/BF16 weights or activations onto low-bit integers
  (INT8, INT4) after training.'
extractiveSummary: '**Post-training quantization (PTQ)** maps FP16/BF16 weights or activations onto low-bit
  integers (INT8, INT4) after training.'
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
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Post-training quantization and speculative decoding

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Inference, KV cache, quantization, and long context on [Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Post-training quantization (PTQ)** maps FP16/BF16 weights or activations onto low-bit integers (INT8, INT4) after training. **Symmetric quantization** centers zero at `0` with scale `s = max(|x|) / q_max` and `q = clamp(round(x / s), -q_max, q_max)` (where `q_max = 127` for INT8 or `7` for signed INT4); **asymmetric affine quantization** takes a skewed range `[x_min, x_max]`, widened to include 0 if necessary, via scale `s = (x_max - x_min) / (q_max - q_min)` and integer zero-point `z = round(-x_min / s) + q_min`. An all-zero group leaves no range, so set `s = 1` there instead of dividing by zero. Computing one scale per small **group** (such as `g = 128` weights) confines large weights to their own group while adding `16 / 128 = 0.125` bits of FP16 scale metadata per weight.

## Core Rule

Use group-wise `W4A16` when the weight bytes read from HBM limit decode. Use `W8A8` with its activation outliers handled when tensor-core compute limits prefill. In speculative decoding, accept a draft token `x` with probability `min(1, p(x) / q(x))` and resample a rejection from `norm(max(0, p - q))`, which keeps the output distribution equal to `p`.

## Key Steps

1. Choose symmetric quantization for zero-centered weights (`q_max = 7` for INT4, `127` for INT8) and asymmetric affine quantization when activations are one-sided (such as post-ReLU tensors).
2. Set quantization group size `g` (for example `64` or `128` consecutive weights), where one FP16 scale per group adds `16 / g` bits per weight (`0.25` bits at `g = 64` and `0.125` bits at `g = 128`) plus any zero-point metadata for asymmetric schemes.
3. Profile activation channel maxima on a small calibration set before `W8A8` deployment; apply `SmoothQuant` migration factors `s_j = max(|X_j|)^alpha / max(|W_j|)^(1 - alpha)` (often `alpha = 0.5`) to equalize dynamic ranges, with a small positive floor in place of any maximum that is 0.
4. In speculative decoding, measure the acceptance rate `alpha` and the draft-to-target latency ratio `c` to select lookahead depth `K`. If each draft token is accepted with the same probability `alpha < 1` once all before it were accepted, a cycle emits `(1 - alpha^(K + 1)) / (1 - alpha)` tokens on average, counting the final replacement or bonus token. If acceptance varies by position or context, measure emitted tokens per cycle directly.
5. Verify quantized checkpoints on held-out perplexity and task evaluations, and compare the token frequencies of speculative decoding with those of the target model. The acceptance and residual formulas make it exact; the sampling test catches errors in the code.

## Watch Out

Quantizing activations per-tensor without checking for emergent outlier channels can collapse most normal activations onto zero and sharply raise perplexity. Similarly, deploying speculative decoding at large batch sizes `B` where the target model is already compute-bound adds `K` extra parallel token verifications without spare compute headroom, which can raise latency instead of lowering it.

## Diagrams

![A left-to-right flowchart showing a draft model node feeding a target model scoring node, followed by an acceptance decision diamond that branches either to accepting the drafted tokens with a bonus token or to keeping the accepted prefix and resampling from the normalized positive residual distribution.](./assets/diagrams/post-training-quantization-and-speculative-decoding-picture-1.svg)

## Connections

- **Interactive lesson:** [Post-training quantization and speculative decoding on Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding.md)
- **Previous in unit:** [Sampling, temperature, top-p, and structured decoding](./sampling-temperature-top-p-and-structured-decoding.md)
- **Next in unit:** [Long context, RoPE scaling, and PagedAttention](./long-context-rope-scaling-and-paged-attention.md)
- **Builds on:** [Prefill, decode, and KV cache accounting](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md) — Choosing W4A16 weight-only quantization for small-batch decode versus W8A8 integer matmuls for prefill follows the roofline split between HBM-bandwidth-bound decode and compute-bound prefill.
