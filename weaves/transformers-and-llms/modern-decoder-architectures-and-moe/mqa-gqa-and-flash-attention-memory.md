---
id: 6e461e1b-b3e7-507a-be25-3dfb191c0230
slug: mqa-gqa-and-flash-attention-memory
title: MQA, GQA, and FlashAttention memory
summary: Standard Multi-Head Attention (MHA) projects `d_model` inputs through `W_Q` of shape `(d_model,
  n_q * d_head)` and `W_K`, `W_V` of shape `(d_model, n_kv * d_head)` with `n_kv = n_q`, storing one key
  vector and one...
extractiveSummary: Standard Multi-Head Attention (MHA) projects `d_model` inputs through `W_Q` of shape
  `(d_model, n_q * d_head)` and `W_K`, `W_V` of shape `(d_model, n_kv * d_head)` with `n_kv = n_q`, storing
  one key vector and one...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - modern-decoder-architectures-and-moe
tags:
- computing
- distilled-summary
- modern-decoder-architectures-and-moe
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# MQA, GQA, and FlashAttention memory

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Modern decoder architectures and Mixture of Experts on [Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Standard Multi-Head Attention (MHA) projects `d_model` inputs through `W_Q` of shape `(d_model, n_q * d_head)` and `W_K`, `W_V` of shape `(d_model, n_kv * d_head)` with `n_kv = n_q`, storing one key vector and one value vector per attention head at every layer. During autoregressive decoding, reading the cached KV tensor from GPU High-Bandwidth Memory (HBM) on every generated token requires memory capacity and read bandwidth proportional to `n_kv`. **Multi-Query Attention (MQA)** shares a single key head and single value head across all `n_q` query heads (`n_kv = 1`), shrinking KV cache size by a factor of `n_q`. **Grouped-Query Attention (GQA)** interpolates between MHA and MQA by dividing `n_q` query heads into `n_kv` groups of size `g = n_q / n_kv`, where each group shares one key head and one value head, reducing KV cache bytes by exact factor `g = n_q / n_kv`.

## Core Rule

Compute per-sequence KV cache bytes as `2 * L * N * n_kv * d_head * bytes_per_elem`, verify `n_q % n_kv == 0` in GQA, and in an unnormalized tiled online-softmax accumulator rescale both `l_i` and `acc` by `exp(m_old - m_new)` whenever a block raises `m_i` (alternative tiled kernels maintain a running normalized output alongside the running maximum and denominator or log-sum-exp).

## Key Steps

1. Choose `n_kv` dividing `n_q` (such as `n_q = 32, n_kv = 8`, group size `g = 4`) and project `K` and `V` to shape `(T, n_kv * d_head)` instead of `(T, n_q * d_head)`.
2. Map query head index `r` to KV head index `r // g` during score computation and value aggregation without physically duplicating cached KV tensors in HBM.
3. In tiled attention, initialize per-query state `m_i = -inf`, `l_i = 0`, and `acc = 0` inside SRAM.
4. For each `(K_b, V_b)` tile, compute `s_b` and skip the tile if every key in it is masked for this query, because `-inf - (-inf)` would give `NaN`. Otherwise compute `m_new = max(m_i, max(s_b))`, set `alpha = exp(m_i - m_new)`, update `l_i = l_i * alpha + sum(exp(s_b - m_new))`, update `acc = acc * alpha + exp(s_b - m_new) @ V_b`, and set `m_i = m_new` for the next tile.
5. After the final block, divide `acc` by `l_i` in every row that had a visible key (a fully masked padding row has `l_i = 0`, so set its output to 0 and its log-sum-exp to `-inf`) and store `O_i` along with log-sum-exp `m_i + log(l_i)` in HBM for the backward pass.

## Watch Out

Expanding GQA keys and values via `repeat_interleave` into a materialized `(n_q, N, d_head)` tensor in HBM before calling attention allocates the full MHA tensor size in HBM instead of the `n_q / n_kv` reduced GQA footprint. Similarly, forgetting to rescale `acc` alongside `l_i` when `m_new > m_i` in an unnormalized online-softmax accumulator leaves that row's output wrong.

## Diagrams

![Flowchart showing Q, K, V blocks in HBM streaming into on-chip SRAM where block Q_i K_j^T, running max m_i, running sum l_i, and rescaled accumulator update in a loop before writing final output O back to HBM.](./assets/diagrams/mqa-gqa-and-flash-attention-memory-picture-1.svg)

## Connections

- **Interactive lesson:** [MQA, GQA, and FlashAttention memory on Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory.md)
- **Previous in unit:** [Encoder-decoder vs decoder-only designs](./encoder-decoder-vs-decoder-only-designs.md)
- **Next in unit:** [Sparse Mixture of Experts and routing](./sparse-mixture-of-experts-and-routing.md)
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — MQA and GQA reduce Multi-Head Attention's per-head W_K and W_V projections from n_q to n_kv shared KV heads while preserving the same per-head scaled dot-product attention structure.
- **Comes back in:** [Prefill, decode, and KV cache accounting](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md) — Serving VRAM accounting applies Grouped-Query Attention's KV-cache byte formula: fewer KV heads divide the cache bytes by n_q_heads / n_kv_heads relative to MHA, and decode reads that many fewer KV bytes when the kernel reads each shared head once.
