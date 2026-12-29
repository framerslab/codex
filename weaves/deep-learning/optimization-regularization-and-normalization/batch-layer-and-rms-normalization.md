---
id: 03fbb504-98bc-56ae-9508-827badd4ab7f
slug: batch-layer-and-rms-normalization
title: Batch, layer, and RMS normalization
summary: As parameters update across layers, the mean and variance of intermediate activations can drift,
  making downstream layers chase moving input scales.
extractiveSummary: As parameters update across layers, the mean and variance of intermediate activations
  can drift, making downstream layers chase moving input scales.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - optimization-regularization-and-normalization
tags:
- computing
- deep-learning
- distilled-summary
- optimization-regularization-and-normalization
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks
  - deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Batch, layer, and RMS normalization

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Optimization, regularization, and normalization on [Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

As parameters update across layers, the mean and variance of intermediate activations can drift, making downstream layers chase moving input scales. Normalization layers standardize intermediate tensors along a chosen set of axes and then apply learnable affine parameters **scale (`gamma`)** and **shift (`beta`)** so the layer can still represent any desired range.

## Core Rule

Match the normalization layer to the tensor structure (BatchNorm or GroupNorm for fixed-grid CNNs, LayerNorm or RMSNorm for sequence and transformer models), omit a preceding bias only when it is constant over the axes being centered (for example, a per-channel `Conv2d` bias is canceled by `BatchNorm2d`'s batch mean subtraction, whereas a per-feature `Linear` bias before `LayerNorm` varies across the centered feature axis and is not fully canceled), and switch standard BatchNorm (`track_running_stats=True`) to `eval()` before inference so evaluation uses stored running statistics.

## Key Steps

1. Inspect which axes hold independent examples (`N`) versus channels or features (`C` or `D`) before picking a normalization layer.
2. For BatchNorm, initialize `gamma = 1`, `beta = 0`, `running_mean = 0`, and `running_var = 1`, updating running stats only during training steps.
3. For LayerNorm on `(N, T, D)` sequence tensors, standardize (center and scale) over the trailing feature axis `D`; for RMSNorm, rescale each token over axis `D` by its root mean square without mean centering, independently of other batch items and sequence positions.
4. Verify `eval()` outputs match single-item and batched inference identically once running statistics are frozen.

## Watch Out

Forgetting `model.eval()` on a network with standard BatchNorm (`track_running_stats=True`) causes evaluation predictions for one image to depend on which other images happen to sit in the same test batch, and crashes or returns zeros on batch size 1 because single-item variance is zero. Separately, keeping a learnable per-channel bias in a `Conv2d` layer immediately before `BatchNorm2d` wastes parameters because subtracting the per-channel batch mean cancels any constant channel offset (unlike a per-feature `Linear` bias before `LayerNorm`, which varies across features).

## Diagrams

![A diagram contrasting reduction axes on an (N, D) activation matrix: BatchNorm computes mean and variance down each column across all N samples and tracks running stats for eval; LayerNorm computes mean and variance across each row of D features independently per sample; RMSNorm divides each row by its root mean square with no mean subtraction.](./assets/diagrams/batch-layer-and-rms-normalization-picture-1.svg)

## Connections

- **Interactive lesson:** [Batch, layer, and RMS normalization on Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization.md)
- **Previous in unit:** [Regularization, dropout, and early stopping](./regularization-dropout-and-early-stopping.md)
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Distinguishing the leading batch axis N from the trailing feature dimension D of network tensors to select per-example normalization axes.
- **Comes back in:** [Transfer learning and vision tasks](../../deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks.md) — Managing BatchNorm's affine gamma and beta parameters separately from its train()-mode running_mean and running_var buffers when freezing a pretrained backbone.
- **Comes back in:** [Mixed precision, gradient accumulation, and memory](../../deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory.md) — Using the distinction between per-example LayerNorm and batch-dependent BatchNorm statistics to explain why micro-batch gradient accumulation reproduces exact full-batch gradients for LayerNorm but not BatchNorm.
