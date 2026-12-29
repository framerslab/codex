---
id: f833bab6-bf1f-5127-a411-8931ab277cf9
slug: long-context-rope-scaling-and-paged-attention
title: Long context, RoPE scaling, and PagedAttention
summary: Modern Transformers encode token order with **Rotary Position Embedding (RoPE)**, rotating each
  2D pair `(2i, 2i+1)` of query and key vectors at position `m` by angle `m * theta_i`, where `theta_i
  = base^(-2*i / d)`.
extractiveSummary: Modern Transformers encode token order with **Rotary Position Embedding (RoPE)**, rotating
  each 2D pair `(2i, 2i+1)` of query and key vectors at position `m` by angle `m * theta_i`, where `theta_i
  = base^(-2*i / d)`.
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
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/post-training-quantization-and-speculative-decoding
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Long context, RoPE scaling, and PagedAttention

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Inference, KV cache, quantization, and long context on [Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Modern Transformers encode token order with **Rotary Position Embedding (RoPE)**, rotating each 2D pair `(2i, 2i+1)` of query and key vectors at position `m` by angle `m * theta_i`, where `theta_i = base^(-2*i / d)`. Positions enter the dot product of two rotated pairs only through `(m - n) * theta_i`, so attention scores carry relative distance along with content. Extending context length by factor `s = L_target / L_train` without modifying frequencies pushes long-wavelength pairs into unseen phase angles. **Linear Position Interpolation (PI)** divides every position by `s` (`m / s`), crowding neighboring local tokens together; **NTK-aware scaling** instead raises the RoPE base to `base' = base * s^(d / (d - 2))`, stretching low-frequency dimensions while preserving high-frequency local resolution; and **YaRN** partitions dimensions by wavelength (leaving short wavelengths unscaled, interpolating long wavelengths, and blending the middle band) and multiplies queries and keys each by `sqrt(1 / t) = 0.1 * ln(s) + 1`, so the attention logits are multiplied by `1 / t`.

## Core Rule

Compute RoPE angles via `m * base^(-2*i / d)` and extend beyond `L_train` with NTK base scaling `base' = base * s^(d / (d - 2))` or YaRN wavelength-band interpolation plus the factor `sqrt(1 / t) = 0.1 * ln(s) + 1` on queries and keys; manage KV memory in fixed `B`-token paged blocks indexed by per-sequence block tables, hashing immutable prefix blocks for cross-request sharing.

## Key Steps

1. Compare each RoPE pair's wavelength `lambda_i = 2 * pi / theta_i` with `L_train`. With YaRN's settings for Llama, a pair that turns more than 32 times within `L_train` stays unscaled, one that turns less than once is slowed by the full `s`, and those between are blended linearly.
2. When deploying Sliding-Window Attention with window `W`, implement a fixed-size rolling KV ring buffer of length `W` per layer using modulo indexing `pos % W` so memory stays `O(W)` on long streams.
3. Choose a PagedAttention block size `B` (commonly `16` or `32` tokens) balancing low internal fragmentation (`<= B - 1` wasted slots per sequence) against the GPU's parallelism, which very small blocks leave partly unused.
4. Place byte-identical static system instructions and shared documents before per-request variables, so the prefix cache can share the leading full blocks across requests.
5. Evaluate long-context models with needle-in-a-haystack retrieval across all depths and context positions, not average perplexity alone, because perplexity averages over all tokens and hides the few that need the long context, and a sliding-window model can fail the needle test.

## Watch Out

Placing a per-request timestamp, UUID, or user-specific variable at the start of a system prompt prevents prefix caching from sharing subsequent blocks: a cached block is reused only when its own tokens and all tokens before it are identical, because key and value vectors can depend on every earlier token. A changed token `0` therefore rules out reuse even when the remaining thousands of prompt tokens match.

## Diagrams

![A left-to-right flowchart in which arrows directly connect logical sequence blocks to physical KV blocks: both requests' logical prefix blocks point to one shared physical KV block, while each request's logical unique block points to its own separate physical KV block.](./assets/diagrams/long-context-rope-scaling-and-paged-attention-picture-1.svg)

## Connections

- **Interactive lesson:** [Long context, RoPE scaling, and PagedAttention on Quarry School](https://quarry.school/courses/transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/inference-kv-cache-quantization-and-long-context/long-context-rope-scaling-and-paged-attention.md)
- **Previous in unit:** [Post-training quantization and speculative decoding](./post-training-quantization-and-speculative-decoding.md)
- **Builds on:** [RoPE, ALiBi, and positional schemes](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes.md) — Linear PI, NTK-aware base scaling, and YaRN modify RoPE's 2D coordinate-pair rotation angles m * base^(-2*i / d) to extend context length while preserving relative-offset dot products.
- **Builds on:** [Prefill, decode, and KV cache accounting](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/prefill-decode-and-kv-cache-accounting.md) — PagedAttention partitions each sequence's growing serving KV cache into fixed-size non-contiguous blocks to eliminate contiguous max_seq_len pre-allocation waste.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Position `i` can read only positions `j <= i`, so requests with identical leading tokens can share complete KV blocks in that prefix; after the first differing token, later hidden states can differ even where the token IDs match.
