---
id: 14ff8d0b-4d24-53f2-99b4-9ff4a348914c
slug: weight-initialization-and-gradient-flow
title: Weight initialization and gradient flow
summary: 'Initializing every weight in a hidden layer to the same constant (such as zero) creates exact
  **symmetry**: every neuron in that layer receives identical inputs, produces identical activations,
  and receives identical...'
extractiveSummary: 'Initializing every weight in a hidden layer to the same constant (such as zero) creates
  exact **symmetry**: every neuron in that layer receives identical inputs, produces identical activations,
  and receives identical...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - neural-foundations-and-backpropagation
tags:
- computing
- deep-learning
- distilled-summary
- neural-foundations-and-backpropagation
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones
  - deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Weight initialization and gradient flow

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Neural foundations and backpropagation on [Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Initializing every weight in a hidden layer to the same constant (such as zero) creates exact **symmetry**: every neuron in that layer receives identical inputs, produces identical activations, and receives identical gradients, so all hidden units evolve in lockstep like a single neuron. Random initialization breaks symmetry, while the variance of those random weights determines whether signals stay bounded across deep stacks.

## Core Rule

Break symmetry by sampling weights randomly (biases may start at 0), match the variance formula to the activation (`2 / (fan_in + fan_out)` for linear/tanh, `2 / fan_in` for ReLU, `2 / ((1 + alpha^2) * fan_in)` for Leaky ReLU), and log activation standard deviations and gradient norms at sampled layers across depth (such as first, middle, and last) on the initial forward-backward pass.

## Key Steps

1. Determine `fan_in` (input features or `c_in * k_h * k_w` for convolutions) and `fan_out` for each parameterized layer.
2. Select Kaiming initialization (`std = sqrt(2 / fan_in)` for ReLU, or `std = sqrt(2 / ((1 + alpha^2) * fan_in))` for Leaky ReLU with slope `alpha`) and Xavier initialization (`std = sqrt(2 / (fan_in + fan_out))`) for tanh or linear layers.
3. Initialize bias vectors to 0 (random weights already break hidden-unit symmetry).
4. Run one synthetic unit-variance batch forward and backward through the untrained model and inspect both activation standard deviation and gradient norm at the first, middle, and last layers.

## Watch Out

Reusing Xavier initialization (`std = sqrt(1 / fan_in)` when `fan_in == fan_out`) in a deep ReLU network without normalization loses a factor of `1 / sqrt(2)` in activation standard deviation at every layer, causing activations to shrink by `2^(-L/2)` across `L` layers. Separately, initializing ReLU biases to large negative numbers or taking an oversized initial gradient step can push units permanently to `Z <= 0` (dead ReLUs) where the standard ReLU backward convention (`Z > 0`) assigns derivative 0 on all training examples.

## Diagrams

![A branching diagram from a unit-std input x into three 20-layer width-128 bias-free ReLU stacks: small weights decay toward vanishing activations and gradients, large weights grow toward exploding activations and gradients, and Kaiming initialization keeps sampled layer-20 activation scale near 1.](./assets/diagrams/weight-initialization-and-gradient-flow-picture-1.svg)

## Connections

- **Interactive lesson:** [Weight initialization and gradient flow on Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md)
- **Previous in unit:** [Computation graphs and backpropagation](./computation-graphs-and-backpropagation.md)
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Accounting for ReLU zeroing negative pre-activations (unlike symmetric tanh) when setting initial weight variance in Kaiming initialization.
- **Builds on:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Apply the ReLU mask and multiply by `W.T` at each layer of the backward pass to trace how the initial weight scale can make gradient norms shrink or grow exponentially with depth.
- **Comes back in:** [Residual connections and deep vision backbones](../../deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones.md) — Diagnosing how sequential Jacobian products across L plain layers attenuate early-layer gradients exponentially toward zero.
- **Comes back in:** [Scaled dot-product and multi-head attention](../../deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md) — Computing how summing d_k independent zero-mean products multiplies variance by d_k (std sqrt(d_k)), requiring 1 / sqrt(d_k) scaling to keep variance at 1.
