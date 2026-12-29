---
id: 482d4c9a-c05f-5723-8e01-a0e3c021260e
slug: lora-qlora-and-test-time-reasoning
title: LoRA, QLoRA, and test-time reasoning
summary: Full-parameter mixed-precision fine-tuning of a 70B-parameter model stores FP16 weights, FP16
  gradients, FP32 master weights, and FP32 AdamW first and second moments (16 bytes per parameter before
  activations), which...
extractiveSummary: Full-parameter mixed-precision fine-tuning of a 70B-parameter model stores FP16 weights,
  FP16 gradients, FP32 master weights, and FP32 AdamW first and second moments (16 bytes per parameter
  before activations), which...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - post-training-sft-rlhf-and-dpo
tags:
- computing
- distilled-summary
- post-training-sft-rlhf-and-dpo
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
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

# LoRA, QLoRA, and test-time reasoning

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Post-training: SFT, RLHF, DPO, and reasoning on [Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Full-parameter mixed-precision fine-tuning of a 70B-parameter model stores FP16 weights, FP16 gradients, FP32 master weights, and FP32 AdamW first and second moments (16 bytes per parameter before activations), which comes to 1,120 GB of GPU memory. **Low-Rank Adaptation (LoRA)** freezes each pretrained weight matrix `W_0` of shape `(d_out, d_in)` and injects a trainable low-rank update `W_eff = W_0 + (alpha / r) * B @ A`, where `A` has shape `(r, d_in)` and `B` has shape `(d_out, r)` with `r << min(d_in, d_out)`. `A` starts from random Gaussian draws and `B` starts at all zeros so `B @ A = 0` at step 0, preserving the behavior of the frozen weights initially while cutting trainable parameters from `d_in * d_out` to `r * (d_in + d_out)`. After training, adding `(alpha / r) * B @ A` into `W_0` merges the adapter with zero extra inference matrix multiplications.

## Core Rule

Compute the LoRA forward map as `h = W_0 x + (alpha / r) * B (A x)` with random `A` and zero-initialized `B`. Under QLoRA, store the frozen `W_0` in NF4 and dequantize it to BF16 for computation. At test time, choose the number of samples and majority voting or a verifier by the difficulty of the question and the latency you can accept.

## Key Steps

1. Freeze the base weights and attach LoRA adapters across all linear projections (attention Q, K, V, O and MLP gate, up, down) rather than attention Q and V alone, using rank `r` (such as `8` to `64`) and scaling ratio `alpha / r`.
2. Initialize `A` with Kaiming uniform or Gaussian weights and `B` with exact zeros so step-0 outputs match those of the frozen base exactly. Under QLoRA that base is the quantized one, whose outputs can already differ a little from the original checkpoint's.
3. Under QLoRA, quantize frozen base layers to NF4 with 64-weight blocks and double quantization, set compute dtype to BF16, and use a paged optimizer to handle memory spikes.
4. After FP16/BF16 LoRA training, fold `(alpha / r) * B @ A` into `W_0` before serving (or keep adapters unmerged when serving many tenant adapters over one shared base).
5. For test-time scaling on math or code, compare single-pass decoding against `K`-sample majority voting and verifier-ranked search over the same `K` samples on a validation split to measure accuracy versus total generated tokens.

## Watch Out

Initializing both LoRA matrices `A` and `B` to zeros leaves `dL/dA = (alpha / r) * B^T G = 0` and `dL/dB = (alpha / r) * G A^T = 0` (where `G = dL/dW_eff`), trapping the adapter at zero forever; conversely, initializing both randomly adds a nonzero perturbation to `W_0` at step 0. In test-time majority voting, sampling `K` paths when a model's single-sample accuracy is below `0.5` on a binary decision concentrates votes onto the wrong answer as `K` grows.

## Diagrams

![A left-to-right flowchart where input x splits into two branches: the top branch passes through frozen W_0 (FP16 for LoRA or NF4 dequantized to BF16 for QLoRA), the bottom branch passes through trainable A, trainable B, and scaling by alpha/r, and both branches sum into output h.](./assets/diagrams/lora-qlora-and-test-time-reasoning-picture-1.svg)

## Connections

- **Interactive lesson:** [LoRA, QLoRA, and test-time reasoning on Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning.md)
- **Previous in unit:** [Direct Preference Optimization and GRPO](./direct-preference-optimization-and-grpo.md)
- **Builds on:** [Pretraining stability, LR schedules, and parallelism](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/pretraining-stability-lr-schedules-and-parallelism.md) — LoRA and QLoRA target the 16 bytes per parameter mixed-precision AdamW memory budget (BF16/FP16 weights, gradients, FP32 master weights, and FP32 moments) by freezing W_0 and training only low-rank factors.
- **Builds on:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md) — LoRA attaches low-rank adapters across the SwiGLU MLP gate, up, and down linear projections inside each transformer block alongside the attention projections.
