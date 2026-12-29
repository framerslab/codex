---
id: 3e708e66-ffce-56ab-bdb9-8a2db7cc74cc
slug: distributed-training-and-inference-optimization
title: Distributed training and inference optimization
summary: '**Distributed Data Parallel (DDP)** replicates all model parameters, gradients, and optimizer
  states on every GPU (`16 * P` bytes per rank for mixed-precision Adam), splits each global batch across
  `N` GPUs, and runs...'
extractiveSummary: '**Distributed Data Parallel (DDP)** replicates all model parameters, gradients, and
  optimizer states on every GPU (`16 * P` bytes per rank for mixed-precision Adam), splits each global
  batch across `N` GPUs, and runs...'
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
  - deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory
  - deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Distributed training and inference optimization

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Generative models and training at scale on [Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Distributed Data Parallel (DDP)** replicates all model parameters, gradients, and optimizer states on every GPU (`16 * P` bytes per rank for mixed-precision Adam), splits each global batch across `N` GPUs, and runs bucketed **AllReduce** collectives during backpropagation so all ranks receive identical averaged gradients and stay synchronized. **ZeRO** (and PyTorch **FSDP**) removes static replication by partitioning states across `N` data-parallel ranks: **ZeRO-1** shards optimizer and master states (`(2 + 2 + 12/N) * P` bytes/GPU), **ZeRO-2** also shards gradients (`(2 + 14/N) * P`), and **ZeRO-3 / FSDP** shards parameters as well (`16 * P / N`), running AllGather to gather full parameters before each layer's forward and backward passes (freeing unowned gathered parameters after each pass) and ReduceScatter during the backward pass to average and shard gradients across ranks.

## Core Rule

Start with DDP when static states plus activations fit one GPU, move to ZeRO-1/2 or FSDP (ZeRO-3) as model state grows, keep tensor parallelism inside high-bandwidth intra-node links, and budget serving VRAM as quantized weights plus `2 * L * B * S * H_kv * d_head * bytes` for the KV cache.

## Key Steps

1. Calculate per-GPU static state for DDP (`16 * P`), ZeRO-1 (`(4 + 12/N) * P`), ZeRO-2 (`(2 + 14/N) * P`), and ZeRO-3 / FSDP (`16 * P / N`) before launching a cluster job.
2. When combining DDP with gradient accumulation, wrap both the forward and backward passes of each non-final micro-batch in `model.no_sync()` so AllReduce runs once on the final micro-batch per optimizer step.
3. Assign parallelism axes to interconnect bandwidth: tensor parallelism inside one multi-GPU node (over a high-bandwidth intra-node GPU interconnect), data/FSDP or pipeline parallelism across nodes.
4. Estimate symmetric INT8/INT4 post-training quantization footprint (`1` B or `0.5` B per weight plus group scales) and validate task metrics on a calibration set before deployment.
5. Compute worst-case KV-cache VRAM (`2 * L_layers * B_max * S_max * H_kv * d_head * bytes_per_elem`) and combine it with model weights, activations, and runtime overhead when setting concurrency limits.

## Watch Out

Under DDP with `K`-step gradient accumulation, running non-final micro-batch forward and backward passes outside `model.no_sync()` triggers a full AllReduce synchronization across all GPUs `K` times per optimizer step instead of once, multiplying network traffic by `K`. Similarly, budgeting inference GPU RAM from quantized weights alone while ignoring KV-cache growth (`B * S`) can exhaust memory once concurrent long-context prompts arrive.

## Diagrams

![A three-series line chart of per-GPU static model-state memory against GPU count: DDP remains flat across all GPU counts, ZeRO-1 drops steeply at first and levels toward its unsharded parameter-and-gradient floor, and ZeRO-3 / FSDP decreases inversely with GPU count.](./assets/diagrams/distributed-training-and-inference-optimization-picture-1.svg)

## Connections

- **Interactive lesson:** [Distributed training and inference optimization on Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/distributed-training-and-inference-optimization.md)
- **Previous in unit:** [Mixed precision, gradient accumulation, and memory](./mixed-precision-gradient-accumulation-and-memory.md)
- **Builds on:** [Mixed precision, gradient accumulation, and memory](../../deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory.md) — Use the 16-bytes-per-parameter (`16 * P` bytes total) mixed-precision Adam breakdown (2 bytes weights, 2 bytes gradients, 4 bytes FP32 master weights, 8 bytes FP32 moments) to calculate per-GPU static memory under DDP replication and ZeRO-1/2/3 sharding.
- **Builds on:** [Scaled dot-product and multi-head attention](../../deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md) — Sizing autoregressive KV-cache memory from multi-head attention's per-head Key and Value tensors (H_kv heads of dimension d_head across sequence length S).
