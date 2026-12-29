---
id: 1b71e1c8-d62d-51d1-99f5-709c87bf36df
slug: tensors-affine-layers-and-activations
title: Tensors, affine layers, and activations
summary: A deep network processes batches of inputs as multidimensional arrays called **tensors**, where
  the leading axis indexes examples (`N`) and trailing axes hold features (`D`).
extractiveSummary: A deep network processes batches of inputs as multidimensional arrays called **tensors**,
  where the leading axis indexes examples (`N`) and trailing axes hold features (`D`).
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
  prerequisites: &id001 []
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  - deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow
  - deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization
  - deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields
  - deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency
  - deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory
  - deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Tensors, affine layers, and activations

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Neural foundations and backpropagation on [Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A deep network processes batches of inputs as multidimensional arrays called **tensors**, where the leading axis indexes examples (`N`) and trailing axes hold features (`D`). Each **affine layer** computes `Z = XW + b`, multiplying an `(N, D_in)` batch by a `(D_in, D_out)` weight matrix `W` and broadcasting a `(D_out,)` bias vector `b` across every row.

## Core Rule

Check that every matrix product matches inner dimensions `(N, D_in) @ (D_in, D_out) -> (N, D_out)`, verify bias shape `(D_out,)` broadcasts across axis 0 only, and place a nonlinear activation after every hidden affine layer while leaving the final prediction layer linear for regression or raw logits.

## Key Steps

1. Inspect the batch axis `N` and feature axis `D_in` of input tensor `X` before allocating layer parameters.
2. Allocate `W` with shape `(D_in, D_out)` and `b` with shape `(D_out,)` so `X @ W + b` produces `(N, D_out)`.
3. Apply a hidden activation such as ReLU or GELU elementwise to produce `H` of the exact same shape `(N, D_out)`.
4. Compute the final output with an affine layer that omits hidden squashing so downstream losses receive unbounded predictions or logits.

## Watch Out

Applying ReLU or sigmoid to the final output layer of a regression model clips or squashes predictions (for example, preventing negative targets or values above 1). A second silent bug occurs when a bias vector has shape `(N, 1)` or `(D_out, 1)` instead of `(D_out,)`, causing NumPy broadcasting to inflate an `(N, D_out)` tensor into an unintended higher-rank array.

## Diagrams

![A left-to-right flowchart showing input tensor X entering the first affine layer Z1 = XW1 + b1, passing through elementwise ReLU to hidden tensor H1, and entering the output affine layer Y = H1W2 + b2.](./assets/diagrams/tensors-affine-layers-and-activations-picture-1.svg)

## Connections

- **Interactive lesson:** [Tensors, affine layers, and activations on Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md)
- **Next in unit:** [Loss functions and softmax cross-entropy](./loss-functions-and-softmax-cross-entropy.md)
- **Comes back in:** [Loss functions and softmax cross-entropy](../../deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md) — Leaving the final affine layer linear so it emits unbounded raw logits z for downstream multi-class classification losses.
- **Comes back in:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Using the forward affine layer definition Z = XW + b and output tensor shape (N, D_out) to derive and shape-check the backward gradients dW, db, and dX.
- **Comes back in:** [Weight initialization and gradient flow](../../deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md) — Accounting for ReLU zeroing negative pre-activations (unlike symmetric tanh) when setting initial weight variance in Kaiming initialization.
- **Comes back in:** [Batch, layer, and RMS normalization](../../deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization.md) — Distinguishing the leading batch axis N from the trailing feature dimension D of network tensors to select per-example normalization axes.
- **Comes back in:** [Convolution, padding, stride, and receptive fields](../../deep-learning/convolutional-networks-and-residual-architectures/convolution-padding-stride-and-receptive-fields.md) — Calculating the dense affine layer weight count (D_in * D_out) on a flattened image vector to contrast dense layers against spatially shared convolutional kernels.
- **Comes back in:** [Pooling, modern CNN blocks, and efficiency](../../deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md) — Applying the same C_in -> C_out affine projection at every spatial location via a 1x1 pointwise convolution.
- **Comes back in:** [LSTMs, GRUs, and gated memory](../../deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory.md) — Using sigmoid outputs in (0, 1) as multiplicative gates and tanh outputs in (-1, 1) as candidate state values inside an LSTM cell.
- **Comes back in:** [Autoencoders and variational autoencoders](../../deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders.md) — Leaving the final encoder output layers linear and unconstrained so they emit real-valued mu and logvar tensors of shape (B, d_z).
