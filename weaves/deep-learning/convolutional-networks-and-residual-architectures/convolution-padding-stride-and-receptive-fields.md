---
id: 40bfe730-7fc6-5c1a-988b-41e2dfffb33e
slug: convolution-padding-stride-and-receptive-fields
title: Convolution, padding, stride, and receptive fields
summary: Flattening a `224 x 224 x 3` RGB image into a dense vector creates `150,528` input entries; connecting
  that to `1,000` hidden units requires over `150` million weights in a single affine layer and discards
  2D...
extractiveSummary: Flattening a `224 x 224 x 3` RGB image into a dense vector creates `150,528` input
  entries; connecting that to `1,000` hidden units requires over `150` million weights in a single affine
  layer and discards 2D...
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
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Convolution, padding, stride, and receptive fields

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Convolutional networks and residual architectures on [Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Flattening a `224 x 224 x 3` RGB image into a dense vector creates `150,528` input entries; connecting that to `1,000` hidden units requires over `150` million weights in a single affine layer and discards 2D neighborhood structure. A **2D convolutional layer** slides a small weight tensor (a **kernel**) across height `H` and width `W`, sharing the exact same weights at every spatial coordinate. Weight sharing enforces **translation equivariance** (shifting a pattern in the image shifts its activation in the output feature map) and focuses each unit on local patches.

## Core Rule

Compute `H_out = floor((H + 2*P - D*(K - 1) - 1) / S) + 1` before writing each convolutional stage, use `P = D * (K - 1) // 2` for odd `K` and `S = 1` to preserve spatial dimensions (`P = (K - 1) // 2` is the `D = 1` case), and compute per-image spatial MACs from kernel weights alone (`C_out * C_in * K_h * K_w * H_out * W_out`), counting bias parameters (`+ C_out`) separately.

## Key Steps

1. Confirm the tensor layout (`NCHW` in PyTorch vs `NHWC` in some mobile or TPU runtimes) before computing output shapes.
2. Pick odd kernel sizes (typically `3x3`) with `padding = D * (K - 1) // 2` to keep height and width constant at `stride = 1` (`padding = (K - 1) // 2` when `D = 1`).
3. Set `stride = 2` (with `padding = 1` for `3x3`, `D = 1`) to downsample between network stages (halving height and width cleanly for even `H` and `W`, or mapping odd `H` to `(H + 1) // 2`).
4. Verify parameter count `C_out * C_in * K_h * K_w` (+ `C_out` if bias is enabled), MAC count `C_out * C_in * K_h * K_w * H_out * W_out`, and output spatial dimensions on a dummy tensor before training.

## Watch Out

Assuming that a `3x3` convolution has only `9` weights ignores the input and output channel dimensions: a `3x3` conv from `256` channels to `512` channels actually allocates `512 * 256 * 3 * 3 = 1,179,648` weights. Separately, stacking many `stride = 2` convolutions without padding on odd spatial dimensions drops the rightmost and bottommost edge pixels asymmetrically.

## Diagrams

![A left-to-right flowchart showing an input tensor passing through a zero-padding step, entering a sliding multi-channel kernel with stride, and producing an output feature map tensor.](./assets/diagrams/convolution-padding-stride-and-receptive-fields-picture-1.svg)

## Connections

- **Interactive lesson:** [Convolution, padding, stride, and receptive fields on Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields.md)
- **Next in unit:** [Pooling, modern CNN blocks, and efficiency](./pooling-modern-cnn-blocks-and-efficiency.md)
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Calculating the dense affine layer weight count (D_in * D_out) on a flattened image vector to contrast dense layers against spatially shared convolutional kernels.
- **Comes back in:** [Pooling, modern CNN blocks, and efficiency](../../deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md) — Computing standard 2D convolution parameter counts (C_out * C_in * K^2) and spatial MACs (params * H_out * W_out) as the baseline for depthwise separable efficiency comparisons.
