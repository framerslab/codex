---
id: 705e3b89-02dc-59ed-b539-03207f7e07f0
slug: causal-self-attention-and-multi-head-projections
title: Causal self-attention and multi-head projections
summary: 'Given token representations `X` of shape `(T, d_model)`, self-attention builds three linear
  projections: **queries** `Q = X W_Q`, **keys** `K = X W_K`, and **values** `V = X W_V`.'
extractiveSummary: 'Given token representations `X` of shape `(T, d_model)`, self-attention builds three
  linear projections: **queries** `Q = X W_Q`, **keys** `K = X W_K`, and **values** `V = X W_V`.'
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
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
  - transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs
  - transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Causal self-attention and multi-head projections

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Tokenization, embeddings, and attention mechanics on [Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Given token representations `X` of shape `(T, d_model)`, self-attention builds three linear projections: **queries** `Q = X W_Q`, **keys** `K = X W_K`, and **values** `V = X W_V`. Each query row `q_i` measures compatibility against every key row `k_j` via the scaled inner product `(q_i . k_j) / sqrt(d_k)`. Softmax across keys converts each row of scores into a convex weight distribution `alpha_(i,j)` that sums to 1, and multiplying by `V` returns the weighted sum `sum_j alpha_(i,j) v_j`.

## Core Rule

Apply the `-inf` upper-triangular causal mask after dividing by `sqrt(d_k)` and strictly before softmax, subtract each row's maximum logit before exponentiating so shifted logits lie in `[-inf, 0]` (masked entries remain at `-inf` while finite entries lie in `(-inf, 0]`, and exponentiation maps `-inf` to `0`), and verify `h * d_k = h * d_v = d_model` with total MHA projection weights (excluding biases) equal to `4 * d_model^2`.

## Key Steps

1. Project `X` of shape `(T, d_model)` into `Q`, `K`, and `V` via `(d_model, d_model)` matrices, reshape each `(T, d_model)` tensor to `(T, h, d_k)` first, and then transpose axes `(0, 1)` to `(h, T, d_k)`.
2. Compute raw compatibility scores `(Q @ K^T) / sqrt(d_k)` of shape `(h, T, T)`.
3. Construct an upper-triangular mask with `-inf` for indices `j > i` and `0` for `j <= i`, and add it to the score tensor.
4. Subtract the row maximum along the key axis, exponentiate, and normalize rows to sum to 1 to obtain causal attention weights.
5. Multiply weights by `V`, transpose and reshape from `(h, T, d_k)` to `(T, d_model)`, and multiply by `W_O`.

## Watch Out

Future tokens have to be excluded before the softmax normalizes. Zeroing their entries *after* softmax, or setting their logits to `0` instead of `-inf`, leaves them in the denominator, so training leaks information about later tokens that the model will not have when it generates text.

## Diagrams

![Top-down flowchart showing X branching into Q, K, and V projections, splitting across h heads, multiplying Q by K transpose divided by sqrt(d_k), adding the causal mask, applying softmax, multiplying by V, concatenating heads, and projecting via W_O.](./assets/diagrams/causal-self-attention-and-multi-head-projections-picture-1.svg)

## Connections

- **Interactive lesson:** [Causal self-attention and multi-head projections on Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md)
- **Previous in unit:** [BPE, WordPiece, and subword tokenization](./bpe-wordpiece-and-subword-tokenization.md)
- **Next in unit:** [RoPE, ALiBi, and positional schemes](./rope-alibi-and-positional-schemes.md)
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — Self-attention takes the (T, d_model) token representation matrix produced by subword tokenization and embedding table lookup as its input X for Q, K, and V projections.
- **Comes back in:** [RoPE, ALiBi, and positional schemes](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes.md) — RoPE rotates each attention head's query and key vectors before scaled dot-product attention, while ALiBi adds head-specific distance biases directly to pre-softmax scaled logits.
- **Comes back in:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md) — A Pre-RMSNorm decoder block wraps causal self-attention inside a normalized residual branch before adding the attention output back to the residual stream.
- **Comes back in:** [Encoder-decoder vs decoder-only designs](../../transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs.md) — Decoder-only and encoder-decoder stacks apply the additive `0 / -inf` causal mask (`-inf` for `j > i`) to scaled decoder self-attention scores before softmax; this lesson extends that additive masking technique to combine with a padding mask in a batch.
- **Comes back in:** [MQA, GQA, and FlashAttention memory](../../transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory.md) — MQA and GQA reduce Multi-Head Attention's per-head W_K and W_V projections from n_q to n_kv shared KV heads while preserving the same per-head scaled dot-product attention structure.
- **Comes back in:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — Teacher forcing relies on the causal mask so a single parallel forward pass computes next-token logits at all T - 1 positions without attending to future tokens.
- **Comes back in:** [Corpus filtering, deduplication, and data mixes](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes.md) — The causal mask lets a position read every position before it, so when packed documents are to be trained independently, block-diagonal document masks also have to hide the documents before its own.
- **Comes back in:** [Compute-optimal Chinchilla scaling laws](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws.md) — The dense 6 * N * D FLOP approximation breaks down when T >> d_model because attention score and value matmuls scale quadratically as O(L * T^2 * d_model).
- **Comes back in:** [Pretraining stability, LR schedules, and parallelism](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism.md) — Tensor Parallelism splits Multi-Head Attention's Q, K, and V projections column-wise, so each GPU works on its own group of heads, and splits the output projection row-wise, so the attention sublayer needs one all-reduce in the forward pass.
