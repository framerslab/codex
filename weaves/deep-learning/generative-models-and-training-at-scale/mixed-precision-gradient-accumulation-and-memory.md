---
id: ed5f9801-c85a-5f76-982a-cb7fea0c4f73
slug: mixed-precision-gradient-accumulation-and-memory
title: Mixed precision, gradient accumulation, and memory
summary: Training memory splits into **static model states** (weights, gradients, optimizer moments) and
  **dynamic activations** (intermediate tensors saved between forward and backward passes).
extractiveSummary: Training memory splits into **static model states** (weights, gradients, optimizer
  moments) and **dynamic activations** (intermediate tensors saved between forward and backward passes).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - generative-models-and-training-at-scale
tags:
- computing
- deep-learning
- distilled-summary
- generative-models-and-training-at-scale
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models
  - deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers
  - deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Mixed precision, gradient accumulation, and memory

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Generative models and training at scale on [Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Training memory splits into **static model states** (weights, gradients, optimizer moments) and **dynamic activations** (intermediate tensors saved between forward and backward passes). For a model with `P` parameters trained with **FP32 Adam**, static states consume `16 * P` bytes (`4` bytes weights + `4` bytes gradients + `4` bytes first moment `m` + `4` bytes second moment `v`). **Mixed-precision training** executes matrix multiplications in 16-bit formats (**FP16** or **BF16**) to halve activation bandwidth and engage tensor-core throughput while retaining an **FP32 master copy** of weights and FP32 Adam moments so small parameter updates (`lr * step`) that would fall below half the local floating-point spacing of a 16-bit weight are not lost to rounding. In the mixed-precision Adam layout that stores persistent 16-bit working weights and gradients alongside FP32 master weights and moments, static storage totals `16 * P` bytes (`2` B 16-bit weights + `2` B 16-bit grads + `4` B FP32 master + `8` B FP32 Adam `m, v`); exact static bytes depend on storage layout (for example, PyTorch autocast over FP32 model parameters keeps FP32 weights, FP32 gradients, and FP32 Adam moments without a separate persistent 16-bit parameter copy).

## Core Rule

Use BF16 autocast without a loss scaler on hardware with native BF16 support, pair FP16 autocast with `GradScaler`, budget static mixed-precision Adam memory according to its storage layout (`16 * P` bytes when storing persistent 16-bit weights and gradients alongside FP32 master and moments) before activations, and apply gradient accumulation or activation checkpointing when activation tensors dominate memory.

## Key Steps

1. Budget static GPU memory first from your storage layout: for the persistent 16-bit weight/gradient plus FP32 master/moments Adam layout, multiply parameter count `P` by `16` bytes (`2` B 16-bit weights + `2` B 16-bit grads + `12` B FP32 master/moments) and divide by `1024^3` for GiB.
2. When activations exceed free VRAM, wrap selected Transformer blocks with `torch.utils.checkpoint` before running the forward pass so per-block activations are recomputed during `.backward()`.
3. Wrap forward and loss computation in autocast (`BF16` if supported; `FP16` with `GradScaler` otherwise), keeping reductions such as softmax and LayerNorm in FP32.
4. For `K`-step gradient accumulation, divide each micro-batch loss by `K` (under FP16, pass `loss / K` through `scaler.scale(...)` before `.backward()`); on step `k % K == 0`, call `optimizer.step()` and `zero_grad()` on BF16, or `scaler.step(optimizer)`, `scaler.update()`, and `zero_grad()` on FP16.
5. Profile peak allocated memory after 2 training steps to separate static state footprint from dynamic activation and fragmentation overhead.

## Watch Out

Accumulating gradients across `K` small micro-batches reproduces the exact full-batch gradient for linear layers and LayerNorm, *not* for BatchNorm: each micro-batch computes BatchNorm mean and variance over only `B_micro` samples rather than `K * B_micro`. Likewise, calling `clip_grad_norm_` *before* `scaler.unscale_(optimizer)` clips the `S`-scaled gradients against threshold `theta`, shrinking real parameter updates by `1 / S`.

## Diagrams

![Four sequential stage tiles showing: 1. 16-bit fwd (autocast matmul), 2. Scale + bwd (GradScaler FP16), 3. Unscale grad (grads / S), and 4. Master step (FP32 Adam update).](./assets/diagrams/mixed-precision-gradient-accumulation-and-memory-picture-1.svg)

## Connections

- **Interactive lesson:** [Mixed precision, gradient accumulation, and memory on Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory.md)
- **Previous in unit:** [GANs and diffusion models](./gans-and-diffusion-models.md)
- **Next in unit:** [Distributed training and inference optimization](./distributed-training-and-inference-optimization.md)
- **Builds on:** [SGD, momentum, and adaptive optimizers](../../deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md) — Counting Adam's two FP32 moment state buffers (first moment m and second moment v) alongside weights and gradients to compute the 16-bytes-per-parameter (`16 * P` bytes total) static footprint.
- **Builds on:** [Batch, layer, and RMS normalization](../../deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization.md) — Using the distinction between per-example LayerNorm and batch-dependent BatchNorm statistics to explain why micro-batch gradient accumulation reproduces exact full-batch gradients for LayerNorm but not BatchNorm.
- **Comes back in:** [Distributed training and inference optimization](../../deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization.md) — Use the 16-bytes-per-parameter (`16 * P` bytes total) mixed-precision Adam breakdown (2 bytes weights, 2 bytes gradients, 4 bytes FP32 master weights, 8 bytes FP32 moments) to calculate per-GPU static memory under DDP replication and ZeRO-1/2/3 sharding.
