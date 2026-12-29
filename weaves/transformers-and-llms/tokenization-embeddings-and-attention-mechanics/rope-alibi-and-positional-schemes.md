---
id: ea6888eb-4d05-5e70-87e2-5626f9dd9b5e
slug: rope-alibi-and-positional-schemes
title: RoPE, ALiBi, and positional schemes
summary: 'Unmasked self-attention treats its input as a set: permuting the rows of `X` produces the exact
  same permutation of outputs.'
extractiveSummary: 'Unmasked self-attention treats its input as a set: permuting the rows of `X` produces
  the exact same permutation of outputs.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - tokenization-embeddings-and-attention-mechanics
tags:
- computing
- distilled-summary
- quarry-school
- tokenization-embeddings-and-attention-mechanics
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# RoPE, ALiBi, and positional schemes

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Tokenization, embeddings, and attention mechanics on [Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Unmasked self-attention treats its input as a set: permuting the rows of `X` produces the exact same permutation of outputs. A causal mask breaks that symmetry, because each position reads only itself and the positions before it, yet the original Transformer and modern open-weights models also inject explicit **positional encodings** so that the model can use token order.

## Core Rule

Apply RoPE to `Q` and `K` and leave `V` unrotated, use the same pairing convention (adjacent `(2k, 2k+1)` vs split-half `(k, k + d_k/2)`) in training and in KV-cache inference, keep the trained frequency base `base` unless a context-extension method such as NTK-aware scaling raises it, and apply ALiBi biases before masking and softmax.

## Key Steps

1. Compute inverse frequencies `inv_freq[k] = base^(-2k / d_k)` for `k = 0, ..., d_k/2 - 1` (commonly `base = 10000` or `500000` for extended context).
2. For each sequence position `m`, form angle vector `m * inv_freq` and cache its cosine and sine tables.
3. Rotate each 2D coordinate pair `(x_even, x_odd)` of `Q` and `K` to `(x_even cos - x_odd sin, x_even sin + x_odd cos)`.
4. Verify invariance by testing that `(R_m q) . (R_n k)` matches `(R_(m+c) q) . (R_(n+c) k)` to floating-point precision for any integer shift `c`.
5. For ALiBi instead of RoPE, assign geometric slopes `m_h = 2^(-8h / n_heads)` for `h = 1, ..., n_heads` (the schedule for head counts that are a power of two) and add `-m_h * (i - j)` to causal logits for `j <= i`.

## Watch Out

Do not rotate `V` in standard RoPE: leaving it unrotated is what keeps a layer's output the same when every position shifts by the same amount. Mixing adjacent-pair indexing `(2k, 2k+1)` with split-half indexing `(k, k + d_k/2)` between model checkpoints and inference kernels corrupts the rotated vectors. When a cached key is moved to a new position, the error is zero at shift 0, so a test there misses it, and it can be large from a shift of one token on.

## Diagrams

![Flowchart comparing three branches from token embeddings X: Additive sinusoidal or learned P before projections and scaled dot-product Q K^T / sqrt(d_k), RoPE applying 2D rotation R_m to Q and R_n to K before scaled dot-product (R_m Q) dot (R_n K) / sqrt(d_k), and ALiBi adding -m_h times distance to scaled scores Q K^T / sqrt(d_k), all feeding into Causal Softmax.](./assets/diagrams/rope-alibi-and-positional-schemes-picture-1.svg)

## Connections

- **Interactive lesson:** [RoPE, ALiBi, and positional schemes on Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes.md)
- **Previous in unit:** [Causal self-attention and multi-head projections](./causal-self-attention-and-multi-head-projections.md)
- **Next in unit:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](./pre-ln-rmsnorm-swiglu-and-residual-streams.md)
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — RoPE rotates each attention head's query and key vectors before scaled dot-product attention, while ALiBi adds head-specific distance biases directly to pre-softmax scaled logits.
- **Comes back in:** [Long context, RoPE scaling, and PagedAttention](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention.md) — Linear PI, NTK-aware base scaling, and YaRN modify RoPE's 2D coordinate-pair rotation angles m * base^(-2*i / d) to extend context length while preserving relative-offset dot products.
