---
id: a1d41772-30ac-522b-869d-4f7a12c3c519
slug: pooling-modern-cnn-blocks-and-efficiency
title: Pooling, modern CNN blocks, and efficiency
summary: 'Spatial **pooling** aggregates local `K x K` windows independently inside each channel with
  zero learnable weights: **max pooling** outputs the largest activation in each window (emphasizing the
  strongest local...'
extractiveSummary: 'Spatial **pooling** aggregates local `K x K` windows independently inside each channel
  with zero learnable weights: **max pooling** outputs the largest activation in each window (emphasizing
  the strongest local...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - convolutional-networks-and-residual-architectures
tags:
- computing
- convolutional-networks-and-residual-architectures
- deep-learning
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones
  - deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Pooling, modern CNN blocks, and efficiency

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Convolutional networks and residual architectures on [Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Spatial **pooling** aggregates local `K x K` windows independently inside each channel with zero learnable weights: **max pooling** outputs the largest activation in each window (emphasizing the strongest local detector response) while **average pooling** computes the arithmetic mean. At the end of a convolutional backbone, **global average pooling (GAP)** averages each channel across its entire remaining `H x W` map, collapsing `(N, C, H, W)` to `(N, C)` so a small `C -> K` linear classifier replaces millions of flattened fully connected weights.

## Core Rule

Use global average pooling instead of large flattened dense heads unless exact spatial coordinates must be preserved, use a `1x1` convolution with `stride = 1` and `padding = 0` to adjust channel depth without altering `(H, W)`, and weigh MAC savings from depthwise separable convolutions against memory-bandwidth overhead on the target hardware.

## Key Steps

1. Compute the standard convolution cost `C_out * C_in * K^2` parameters and multiply by `H_out * W_out` for total MACs.
2. When building a depthwise separable block, set `groups = C_in` on the `K x K` spatial conv followed immediately by a `1x1` conv (`groups = 1`) mapping `C_in -> C_out`.
3. At the classifier head, apply `mean(axis=(2, 3))` (global average pooling) to convert `(N, C_out, H_out, W_out)` into `(N, C_out)` before the final `Linear(C_out, num_classes)`.
4. Profile real latency alongside theoretical MACs because depthwise layers have low arithmetic intensity (few FLOPs per byte read from memory).

## Watch Out

Applying global average pooling on a task that depends on exact object location (such as keypoint coordinates or dense segmentation) discards spatial coordinates completely. Separately, assuming a 5x drop in MACs from depthwise separable convolutions yields a 5x wall-clock speedup on a datacenter GPU ignores memory bandwidth limits, because depthwise layers perform far fewer arithmetic operations per memory fetch than dense `3x3` or `1x1` convolutions.

## Diagrams

![A left-to-right flowchart showing an input feature map entering a depthwise convolution stage, passing into a pointwise convolution stage that changes channel count, and ending at global average pooling into a channel vector.](./assets/diagrams/pooling-modern-cnn-blocks-and-efficiency-picture-1.svg)

## Connections

- **Interactive lesson:** [Pooling, modern CNN blocks, and efficiency on Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md)
- **Previous in unit:** [Convolution, padding, stride, and receptive fields](./convolution-padding-stride-and-receptive-fields.md)
- **Next in unit:** [Residual connections and deep vision backbones](./residual-connections-and-deep-vision-backbones.md)
- **Builds on:** [Convolution, padding, stride, and receptive fields](../../deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields.md) — Computing standard 2D convolution parameter counts (C_out * C_in * K^2) and spatial MACs (params * H_out * W_out) as the baseline for depthwise separable efficiency comparisons.
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Applying the same C_in -> C_out affine projection at every spatial location via a 1x1 pointwise convolution.
- **Comes back in:** [Residual connections and deep vision backbones](../../deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones.md) — Using 1x1 pointwise convolutions as channel bottlenecks (1x1 shrink -> 3x3 spatial -> 1x1 expand) and depthwise kernels inside deep residual backbones.
- **Comes back in:** [Transfer learning and vision tasks](../../deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks.md) — Replacing global pooling with a spatial decoder for dense semantic segmentation because global pooling discards spatial coordinates.
