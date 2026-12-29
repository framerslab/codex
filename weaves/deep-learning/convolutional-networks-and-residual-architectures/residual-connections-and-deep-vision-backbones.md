---
id: 5c86b05c-17c0-5b35-a87b-dc4c20322565
slug: residual-connections-and-deep-vision-backbones
title: Residual connections and deep vision backbones
summary: 'Stacking plain convolutional layers deeply empirically encounters the **degradation problem**:
  training error itself rises on deeper plain networks even though a deeper network contains the shallower
  network as a...'
extractiveSummary: 'Stacking plain convolutional layers deeply empirically encounters the **degradation
  problem**: training error itself rises on deeper plain networks even though a deeper network contains
  the shallower network as a...'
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
  - deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency
  - deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks
  - deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Residual connections and deep vision backbones

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Convolutional networks and residual architectures on [Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Stacking plain convolutional layers deeply empirically encounters the **degradation problem**: training error itself rises on deeper plain networks even though a deeper network contains the shallower network as a special case (extra layers acting as identity maps). Unlike overfitting (where training error falls while validation error rises), degradation raises training error alongside validation error, showing an optimization difficulty because standard nonlinear layers find it numerically hard to approximate an exact identity mapping `H(x) = x`.

## Core Rule

Keep the skip branch as a parameter-free identity whenever input and output shapes match, use a `1x1` projection shortcut with `stride = 1` when only channel count changes and a matching downsampling stride when spatial dimensions shrink, and note that initializing the final normalization scale `gamma` of each residual branch near 0 with additive bias `beta = 0` makes the pre-activation residual sum close to the shortcut map when normalized activations are bounded (that shortcut map is the identity only for an identity shortcut).

## Key Steps

1. Check whether `F(x)` preserves `(C, H, W)`; if so, add `x` directly (`y = x + F(x)`).
2. When only channels change (`C_out != C_in`, same `H` and `W`), route `x` through a `stride = 1` `1x1` projection; when downsampling spatially (`stride = 2`), use a `stride = 2` `1x1` projection (or `AvgPool2d(2)` followed by a `stride = 1` `1x1` conv) before addition.
3. For deep backbones (`>= 50` layers), switch basic `3x3 -> 3x3` blocks to bottleneck `1x1 -> 3x3 -> 1x1` blocks to reduce intermediate spatial compute at wide channel counts.
4. Log gradient norms at the first and last residual stages on step 1 to verify gradients stay within a consistent order of magnitude across depth.

## Watch Out

Putting a ReLU or non-invertible squashing function directly onto the identity skip path itself (rather than inside the residual branch) blocks negative values from flowing unobstructed through the shortcut, weakening the gradient highway in very deep networks. Another common bug is using a stride-2 `1x1` projection shortcut on odd-sized feature maps without verifying that the main branch and shortcut produce the exact same `(H_out, W_out)` before elementwise addition.

## Diagrams

![A left-to-right flowchart of a residual block where input x splits into two parallel branches: a residual branch of convolution, normalization, and activation layers producing F(x), and a parallel skip branch (identity or projection shortcut P) rejoining at an elementwise addition node to yield y = F(x) + x for the identity shortcut or y = F(x) + P(x) for a projection shortcut P.](./assets/diagrams/residual-connections-and-deep-vision-backbones-picture-1.svg)

## Connections

- **Interactive lesson:** [Residual connections and deep vision backbones on Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones.md)
- **Previous in unit:** [Pooling, modern CNN blocks, and efficiency](./pooling-modern-cnn-blocks-and-efficiency.md)
- **Next in unit:** [Transfer learning and vision tasks](./transfer-learning-and-vision-tasks.md)
- **Builds on:** [Pooling, modern CNN blocks, and efficiency](../../deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md) — Using 1x1 pointwise convolutions as channel bottlenecks (1x1 shrink -> 3x3 spatial -> 1x1 expand) and depthwise kernels inside deep residual backbones.
- **Builds on:** [Weight initialization and gradient flow](../../deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md) — Diagnosing how sequential Jacobian products across L plain layers attenuate early-layer gradients exponentially toward zero.
- **Comes back in:** [Transformer blocks and positional encoding](../../deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding.md) — Wrapping each Transformer sublayer in an additive identity residual connection (Pre-LN x + Sublayer(LN(x))) to keep an unobstructed identity skip path for gradients.
