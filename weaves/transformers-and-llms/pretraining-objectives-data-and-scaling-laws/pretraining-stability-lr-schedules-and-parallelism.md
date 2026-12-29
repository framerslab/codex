---
id: fe3dbd49-81e4-5575-8bf2-e8d38a9b37bc
slug: pretraining-stability-lr-schedules-and-parallelism
title: Pretraining stability, LR schedules, and parallelism
summary: Large transformer pretraining relies on **AdamW** (Adam with decoupled weight decay, typically
  `beta_1 = 0.9, beta_2 = 0.95, weight_decay = 0.1`), paired with a **linear learning-rate warmup** from
  `0` to `lr_max`...
extractiveSummary: Large transformer pretraining relies on **AdamW** (Adam with decoupled weight decay,
  typically `beta_1 = 0.9, beta_2 = 0.95, weight_decay = 0.1`), paired with a **linear learning-rate warmup**
  from `0` to `lr_max`...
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
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Pretraining stability, LR schedules, and parallelism

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Pretraining objectives, data, and scaling laws on [Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Large transformer pretraining relies on **AdamW** (Adam with decoupled weight decay, typically `beta_1 = 0.9, beta_2 = 0.95, weight_decay = 0.1`), paired with a **linear learning-rate warmup** from `0` to `lr_max` followed by **cosine decay** down to `~0.1 * lr_max`, or a **Warmup-Stable-Decay (WSD)** schedule that holds `lr_max` constant across a stable plateau before entering a decay phase so intermediate checkpoints on the plateau can branch into decay runs without fixing the total step count before training starts. **Global L2 gradient norm clipping** (commonly `max_norm = 1.0`) rescales the entire gradient vector by `max_norm / ||g||_2` whenever `||g||_2 > max_norm`. Under AdamW this protects the second-moment estimate from a sudden gradient spike rather than bounding the step itself.

## Core Rule

Budget `16 * N` bytes of unsharded mixed-precision AdamW state, keep weight decay off 1D normalization gains and biases, clip global L2 gradient norm before the optimizer step, confine Tensor Parallelism inside high-bandwidth intra-node links, and keep pipeline micro-batches `m >= 4 * p` to bound bubble fraction.

## Key Steps

1. Compute static state memory (`16 * N` bytes unsharded) and choose ZeRO stage 1, 2, or 3 (FSDP) to divide state memory across `dp` ranks.
2. When the model does not fit on one GPU, add intra-node Tensor Parallelism (`tp <= 8`) and inter-node Pipeline Parallelism with sufficient micro-batches `m` (such as `m >= 4 * p`, keeping `(p - 1) / (m + p - 1)` below `0.2`).
3. Use BF16 for forward/backward matmuls with FP32 master weights, FP32 AdamW moments, and FP32 softmax/RMSNorm reductions.
4. Configure linear warmup over the first steps, typically 1% to 5% of the total (500 to 8,000 steps in four published runs), followed by cosine decay to `0.1 * lr_max` (or WSD if checkpoint continuation is planned).
5. At each optimizer step, compute the global L2 gradient norm across all parameters before stepping AdamW and, only when `g_norm > max_norm`, scale all gradients by `max_norm / g_norm`.

## Watch Out

Applying Tensor Parallelism across lower-bandwidth inter-node network links stalls every attention and FFN sublayer on blocking all-reduce synchronizations, whereas running FP16 without loss scaling can lose small gradients: below `~6e-5` FP16 values are subnormal and lose precision, and values far below its smallest subnormal, `~6e-8`, round to zero.

## Diagrams

![Top-down flowchart showing a Multi-Node GPU Cluster partitioned along three axes: Data Parallel with ZeRO stages 1, 2, and 3 (sharding optimizer state in stage 1, adding gradients in stage 2, and adding weights in stage 3 across dp ranks), Tensor Parallelism splitting columns then rows with an intra-node all-reduce per sublayer in the forward pass and again in the backward pass, and Pipeline Parallelism chaining p layer stages with m micro-batches, giving bubble fraction (p - 1) / (m + p - 1) for the standard balanced non-interleaved schedule.](./assets/diagrams/pretraining-stability-lr-schedules-and-parallelism-picture-1.svg)

## Connections

- **Interactive lesson:** [Pretraining stability, LR schedules, and parallelism on Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism.md)
- **Previous in unit:** [Compute-optimal Chinchilla scaling laws](./compute-optimal-chinchilla-scaling-laws.md)
- **Builds on:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md) — Mixed-precision pretraining keeps RMSNorm per-token reductions in FP32 while executing forward and backward matrix multiplications in BF16.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Tensor Parallelism splits Multi-Head Attention's Q, K, and V projections column-wise, so each GPU works on its own group of heads, and splits the output projection row-wise, so the attention sublayer needs one all-reduce in the forward pass.
- **Comes back in:** [LoRA, QLoRA, and test-time reasoning](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning.md) — LoRA and QLoRA target the 16 bytes per parameter mixed-precision AdamW memory budget (BF16/FP16 weights, gradients, FP32 master weights, and FP32 moments) by freezing W_0 and training only low-rank factors.
