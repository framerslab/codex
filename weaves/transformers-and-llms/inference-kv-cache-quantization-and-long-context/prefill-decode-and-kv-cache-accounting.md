---
id: 4fa29328-c677-537f-8b56-4f543337bf88
slug: prefill-decode-and-kv-cache-accounting
title: Prefill, decode, and KV cache accounting
summary: Autoregressive LLM serving runs in two distinct hardware regimes.
extractiveSummary: Autoregressive LLM serving runs in two distinct hardware regimes.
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
  - transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Prefill, decode, and KV cache accounting

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Inference, KV cache, quantization, and long context on [Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Autoregressive LLM serving runs in two distinct hardware regimes. During **prefill**, the model processes all `S` prompt tokens in parallel through dense matrix-matrix multiplications (GEMMs), reusing loaded weight tiles across multiple prompt tokens (with actual reuse depending on kernel tiling). This high **arithmetic intensity** (`FLOPs / Bytes` grows about in proportion to `S` while weight reads dominate the traffic) typically saturates GPU tensor-core compute, and with the wait in the queue it sets most of the **Time To First Token (TTFT)**.

## Core Rule

Size serving VRAM as weights and activations plus `kv_bytes = 2 * n_layers * n_kv_heads * d_head * seq_len * batch * bytes_per_elem` for a dense cache. A decode step takes at least `hbm_bytes_read / hbm_bandwidth_bytes_per_sec`; those bytes are `weight_bytes + kv_bytes` when it reads all weights and the whole cache.

## Key Steps

1. Read `num_hidden_layers`, `num_key_value_heads`, and `head_dim` from the model config (when `head_dim` is missing, use `hidden_size / num_attention_heads`) and plug them into `2 * n_layers * n_kv_heads * d_head * bytes_per_elem` to obtain the KV bytes per cached token.
2. Multiply KV bytes per token by peak concurrent `batch * seq_len` and reserve headroom for activations and other run-time data before setting serving concurrency limits.
3. Estimate decode arithmetic intensity as `2 * P * B / (weight_bytes + kv_bytes)`, add the FLOPs of attention over the cache when the context is long, and compare with the target GPU's FP16/BF16 ridge point to see which ceiling is lower. Then check against a measured step time.
4. Measure TTFT and ITL separately in load tests rather than reporting total end-to-end latency alone, because prompt length drives TTFT while, at small batch sizes, the weight and KV-cache bytes read at each step drive ITL.
5. Use a scheduler that admits and removes requests after every decode step (continuous batching) instead of holding a static batch. Split long prompt prefills into bounded chunks between those steps, trading extra chunk passes against long prefill stalls.

## Watch Out

Budgeting GPU memory solely from model weight bytes (`2 * P` for FP16) while ignoring KV cache growth can cause sudden out-of-memory errors under concurrent long-context traffic: in the example above, `32.00 GiB` of MHA KV cache at `B = 16, S = 4096` exceeds the entire `14 GB` weight footprint of a 7B model by more than 2x.

## Diagrams

![A two-series line chart plotting FP16 KV cache memory in GiB on the vertical axis against sequence length in tokens on the horizontal axis, comparing linear growth curves for MHA and GQA where the MHA line rises with a steeper slope than the GQA line.](./assets/diagrams/prefill-decode-and-kv-cache-accounting-picture-1.svg)

## Connections

- **Interactive lesson:** [Prefill, decode, and KV cache accounting on Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md)
- **Next in unit:** [Sampling, temperature, top-p, and structured decoding](./sampling-temperature-top-p-and-structured-decoding.md)
- **Builds on:** [MQA, GQA, and FlashAttention memory](../../transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory.md) — Serving VRAM accounting applies Grouped-Query Attention's KV-cache byte formula: fewer KV heads divide the cache bytes by n_q_heads / n_kv_heads relative to MHA, and decode reads that many fewer KV bytes when the kernel reads each shared head once.
- **Builds on:** [Compute-optimal Chinchilla scaling laws](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws.md) — The arithmetic intensity of decode uses the dense forward-pass estimate of about 2 * P FLOPs per token, multiplied by batch size B.
- **Comes back in:** [Post-training quantization and speculative decoding](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding.md) — Choosing W4A16 weight-only quantization for small-batch decode versus W8A8 integer matmuls for prefill follows the roofline split between HBM-bandwidth-bound decode and compute-bound prefill.
- **Comes back in:** [Long context, RoPE scaling, and PagedAttention](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention.md) — PagedAttention partitions each sequence's growing serving KV cache into fixed-size non-contiguous blocks to eliminate contiguous max_seq_len pre-allocation waste.
