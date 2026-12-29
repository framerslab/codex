---
id: d761f34d-0115-5dbc-859e-99f4af6ed1d1
slug: pre-ln-rmsnorm-swiglu-and-residual-streams
title: Pre-LN, RMSNorm, SwiGLU, and residual streams
summary: A transformer block alternates an attention sublayer and a position-wise feed-forward network
  (FFN) wrapped in residual connections and normalization.
extractiveSummary: A transformer block alternates an attention sublayer and a position-wise feed-forward
  network (FFN) wrapped in residual connections and normalization.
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
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/rope-alibi-and-positional-schemes
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Pre-LN, RMSNorm, SwiGLU, and residual streams

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Tokenization, embeddings, and attention mechanics on [Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A transformer block alternates an attention sublayer and a position-wise feed-forward network (FFN) wrapped in residual connections and normalization. The 2017 **Post-LN** layout placed normalization on the residual sum: `x_(l+1) = Norm(x_l + Sublayer(x_l))`. Modern LLMs adopt **Pre-LN**: `x_(l+1) = x_l + Sublayer(Norm(x_l))`, with one final normalization layer right before the output unembedding projection. Pre-LN keeps an unscaled identity path through the **residual stream**, so backpropagated gradients have a direct path to early layers that bypasses the sublayers and their normalization.

## Core Rule

Wire each block as `x = x + Attention(RMSNorm(x))` followed by `x = x + SwiGLU(RMSNorm(x))`, place one final `RMSNorm` before `W_U`, and size SwiGLU `d_ff` near `(8 / 3) * d_model` rounded to a hardware tile multiple (such as 128 or 256).

## Key Steps

1. Normalize each token across the last axis (`d_model`) by dividing `x` by its root mean square `sqrt(mean(x^2) + eps)` and multiplying by the learned gain vector `g` (yielding the normalized vector `x_norm`).
2. Pass the normalized tensor into causal attention, then add the unnormalized input `x` back to the attention output.
3. Apply a second `RMSNorm` to the updated residual stream before entering the FFN, producing `x_ffn`.
4. Compute two parallel projections `SiLU(x_ffn @ W_gate)` and `x_ffn @ W_up` of width `d_ff`, multiply them element-wise into the gated hidden vector, project through `W_down`, and add to the residual stream.
5. Apply one final `RMSNorm` to the final residual hidden states after the last transformer block before multiplying by `W_U` to produce vocabulary logits.

## Watch Out

Omitting the final normalization layer before `W_U` in a Pre-LN stack hands the unembedding badly scaled inputs, because at initialization the scale of the residual stream grows with depth `L`. Similarly, keeping `d_ff = 4 * d_model` when switching to 3-matrix SwiGLU increases the FFN's weight count and FLOPs by 50%.

## Diagrams

![Top-down flowchart showing residual stream x entering RMSNorm then Causal Attention, adding back to x at a residual sum node, then entering a second RMSNorm and SwiGLU FFN, and adding back to the residual stream.](./assets/diagrams/pre-ln-rmsnorm-swiglu-and-residual-streams-picture-1.svg)

## Connections

- **Interactive lesson:** [Pre-LN, RMSNorm, SwiGLU, and residual streams on Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md)
- **Previous in unit:** [RoPE, ALiBi, and positional schemes](./rope-alibi-and-positional-schemes.md)
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — A Pre-RMSNorm decoder block wraps causal self-attention inside a normalized residual branch before adding the attention output back to the residual stream.
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — The final RMSNorm normalizes the residual stream directly before the output unembedding projection W_U maps hidden states to vocabulary logits.
- **Comes back in:** [Sparse Mixture of Experts and routing](../../transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing.md) — A Sparse Mixture-of-Experts block replaces a transformer layer's dense position-wise FFN with E parallel expert FFNs selected by a learned router.
- **Comes back in:** [Pretraining stability, LR schedules, and parallelism](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism.md) — Mixed-precision pretraining keeps RMSNorm per-token reductions in FP32 while executing forward and backward matrix multiplications in BF16.
- **Comes back in:** [LoRA, QLoRA, and test-time reasoning](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning.md) — LoRA attaches low-rank adapters across the SwiGLU MLP gate, up, and down linear projections inside each transformer block alongside the attention projections.
