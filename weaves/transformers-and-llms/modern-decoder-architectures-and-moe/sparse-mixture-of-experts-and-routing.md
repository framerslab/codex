---
id: 9896b621-898b-5684-92ab-9a4b519c11f2
slug: sparse-mixture-of-experts-and-routing
title: Sparse Mixture of Experts and routing
summary: In a dense transformer, every token activates every FFN weight, so the total parameter count
  `N_total` equals the active count `N_active`, which sets the FFN compute per token.
extractiveSummary: In a dense transformer, every token activates every FFN weight, so the total parameter
  count `N_total` equals the active count `N_active`, which sets the FFN compute per token.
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
  - transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Sparse Mixture of Experts and routing

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Modern decoder architectures and Mixture of Experts on [Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In a dense transformer, every token activates every FFN weight, so the total parameter count `N_total` equals the active count `N_active`, which sets the FFN compute per token. A **Sparse Mixture of Experts (MoE)** layer replaces the dense FFN with `E` independent expert FFNs `FFN_1, ..., FFN_E` plus a lightweight linear **router** `W_r` of shape `(d_model, E)`. For each token vector `x`, the router computes probabilities `p = softmax(x W_r)`, selects the `k` highest-scoring experts `TopK(p)` (`k = 1` in Switch Transformer, `k = 2` in Mixtral), often renormalizes their gating weights `g_i` when `k > 1`, and computes `y = sum_(i in TopK) g_i * FFN_i(x)`.

## Core Rule

Count `N_total` (for weight storage, alongside precision, placement, and runtime buffers) and `N_active` (for per-token FFN compute, alongside routing and attention) separately from the architecture, check them against measured VRAM and FLOPs, log per-expert dispatch fractions `f_i` and dropped-token rates every step, and pair top-`k` routing with load-balancing regularization (`L_aux` or bias-update balancing).

## Key Steps

1. Compute the router logits `z = X @ W_r` of shape `(T, E)` and their softmax in FP32, so the probabilities accumulate with FP32's 23 fraction bits rather than BF16's 7.
2. From these probabilities, select the top-`k` experts per token, and, when `k > 1`, renormalize the `k` selected weights so they sum to `1.0`; at `k = 1` keep the raw probability, or the router gets no gradient from the task loss.
3. Dispatch each token to its selected experts (respecting expert buffer capacity `ceil(C * T * k / E)` if fixed-shape tensors are used) and compute the gated sum of expert FFN outputs.
4. Compute batch dispatch fraction `f_i` (in the Switch-style top-1 formulation, the count of tokens with `argmax(p) == i` divided by batch size `T`, a non-differentiable indicator average; or across all top-`k` assignments normalized by `k * T`) and mean router probability `P_i` over the `T` tokens (differentiable), then add `L_aux = alpha * E * sum(f_i * P_i)` to the main cross-entropy loss.
5. Monitor expert utilization histograms and router z-loss (`mean(log(sum(exp(z)))^2)`) to detect logit explosion or collapse early in training.

## Watch Out

Sizing the memory of an MoE model by `N_active` instead of `N_total` understates what it needs at deployment, because without offloading all `E` experts stay in VRAM even when a single request activates only `k` experts per token.

## Diagrams

![Flowchart showing Token x entering Router softmax(x W_r) which selects Top-k experts among Expert 1, Expert 2, up to Expert E, then multiplies selected expert outputs by their gates g_i and sums them into the output y.](./assets/diagrams/sparse-mixture-of-experts-and-routing-picture-1.svg)

## Connections

- **Interactive lesson:** [Sparse Mixture of Experts and routing on Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing.md)
- **Previous in unit:** [MQA, GQA, and FlashAttention memory](./mqa-gqa-and-flash-attention-memory.md)
- **Next in unit:** [Multimodal LLMs, vision encoders, and tool tokens](./multimodal-llms-vision-encoders-and-tool-tokens.md)
- **Builds on:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md) — A Sparse Mixture-of-Experts block replaces a transformer layer's dense position-wise FFN with E parallel expert FFNs selected by a learned router.
