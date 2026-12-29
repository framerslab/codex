---
id: fa92cc47-b3db-58b7-8d14-7550eae1c18f
slug: scaled-dot-product-and-multi-head-attention
title: Scaled dot-product and multi-head attention
summary: '**Scaled dot-product attention** maps a matrix of queries `Q` `(L_q, d_k)`, keys `K` `(L_k,
  d_k)`, and values `V` `(L_k, d_v)` to context vectors via `Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k))
  V`.'
extractiveSummary: '**Scaled dot-product attention** maps a matrix of queries `Q` `(L_q, d_k)`, keys `K`
  `(L_k, d_k)`, and values `V` `(L_k, d_v)` to context vectors via `Attention(Q, K, V) = softmax(Q K^T
  / sqrt(d_k)) V`.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - recurrent-attention-and-sequence-models
tags:
- computing
- deep-learning
- distilled-summary
- quarry-school
- recurrent-attention-and-sequence-models
relationships:
  prerequisites: &id001
  - deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory
  - deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy
  - deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding
  - deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Scaled dot-product and multi-head attention

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Recurrent, attention, and sequence models on [Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Scaled dot-product attention** maps a matrix of queries `Q` `(L_q, d_k)`, keys `K` `(L_k, d_k)`, and values `V` `(L_k, d_v)` to context vectors via `Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V`. Each row `i` of `Q K^T` computes dot products between query `q_i` and every key `k_j`, and row-wise softmax converts those scores into non-negative weights summing to 1 that form a weighted combination of the value rows `V`.

## Core Rule

Verify `d_model % H == 0`, divide raw `Q K^T` logits by `sqrt(d_k)`, apply causal and padding masks with `-inf` strictly *before* softmax, and subtract each row's maximum logit only when that masked row contains at least one finite entry (handling fully masked rows separately).

## Key Steps

1. Project input `X` `(B, L, d_model)` into `Q`, `K`, and `V`, reshape to `(B, L, H, d_k)`, and transpose to `(B, H, L, d_k)` for batched matmul.
2. Compute scaled logits `S = (Q @ K.transpose(-2, -1)) / sqrt(d_k)` with shape `(B, H, L, L)`.
3. Fill masked positions (future indices `j > i` for causal decoding, or padded key indices) with `-inf` before softmax.
4. For each row that keeps at least one finite entry after masking, compute numerically stable row-wise softmax `exp(S - max(S)) / sum(exp(S - max(S)))` (handling any fully masked row separately so `-inf - (-inf)` never produces `NaN`) and multiply by `V` to obtain `(B, H, L, d_k)`.
5. Transpose back to `(B, L, H, d_k)`, reshape to `(B, L, d_model)`, and multiply by `W_O` `(d_model, d_model)`.

## Watch Out

Applying a causal or padding mask *after* softmax (multiplying probabilities by `0` and `1`) leaves future or padded logits inside the softmax denominator, so remaining row weights fail to sum to `1`. Conversely, if a padding mask sets an entire row of logits to `-inf`, `softmax([-inf, ..., -inf])` evaluates `0 / 0 = NaN` and corrupts gradients across the batch.

## Diagrams

![Four sequential stage tiles showing: 1. Split heads ((B, H, L, d_k)), 2. Score + mask (scale and -inf), 3. Softmax @ V (weights @ V), and 4. Concat @ W_O ((B, L, d_model)).](./assets/diagrams/scaled-dot-product-and-multi-head-attention-picture-1.svg)

## Connections

- **Interactive lesson:** [Scaled dot-product and multi-head attention on Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md)
- **Previous in unit:** [LSTMs, GRUs, and gated memory](./lstms-grus-and-gated-memory.md)
- **Next in unit:** [Transformer blocks and positional encoding](./transformer-blocks-and-positional-encoding.md)
- **Builds on:** [Loss functions and softmax cross-entropy](../../deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md) — Applying numerically stable softmax with row-maximum logit subtraction to turn attention score rows into probability weights.
- **Builds on:** [Weight initialization and gradient flow](../../deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md) — Computing how summing d_k independent zero-mean products multiplies variance by d_k (std sqrt(d_k)), requiring 1 / sqrt(d_k) scaling to keep variance at 1.
- **Comes back in:** [Transformer blocks and positional encoding](../../deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding.md) — Using multi-head attention with Q, K, and V projections and causal masking to assemble encoder-only, decoder-only, and encoder-decoder Transformer blocks.
- **Comes back in:** [Distributed training and inference optimization](../../deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization.md) — Sizing autoregressive KV-cache memory from multi-head attention's per-head Key and Value tensors (H_kv heads of dimension d_head across sequence length S).
