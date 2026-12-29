---
id: fd947693-fcb0-5e65-a919-c8674c2186e6
slug: computation-graphs-and-backpropagation
title: Computation graphs and backpropagation
summary: Every forward pass through a neural network defines a directed acyclic **computation graph**
  whose nodes are intermediate tensors and whose edges are elementary operations such as matrix multiplication,
  addition, and...
extractiveSummary: Every forward pass through a neural network defines a directed acyclic **computation
  graph** whose nodes are intermediate tensors and whose edges are elementary operations such as matrix
  multiplication, addition, and...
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
  - deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow
  - deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping
  - deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients
  - deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Computation graphs and backpropagation

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Neural foundations and backpropagation on [Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every forward pass through a neural network defines a directed acyclic **computation graph** whose nodes are intermediate tensors and whose edges are elementary operations such as matrix multiplication, addition, and ReLU. During forward execution, each node computes its output and caches the minimal activations needed to evaluate its local derivative later.

## Core Rule

Check that every backward gradient tensor has the exact same shape as its forward tensor, sum gradients whenever a node fans out to multiple paths, and verify any custom backward derivation against central finite differences `(L(w + eps) - L(w - eps)) / (2 * eps)` in 64-bit floating point.

## Key Steps

1. Run the forward pass in topological order and store the cached tensors required by each backward rule (`X`, `Z1`, `H1`, `probs`).
2. Seed the reverse pass at the scalar loss with `dL/dL = 1` and compute `dlogits = (probs - one_hot(y)) / N`.
3. Backpropagate through the output affine layer: `dW2 = H1.T @ dlogits`, `db2 = dlogits.sum(axis=0)`, and `dH1 = dlogits @ W2.T`.
4. Mask the ReLU gradient with `dZ1 = dH1 * (Z1 > 0)`, then compute `dW1 = X.T @ dZ1` and `db1 = dZ1.sum(axis=0)`.
5. Compare the analytical `dW1` entries against central finite differences with `eps = 1e-6` to confirm errors stay near `1e-9` or smaller.

## Watch Out

Forgetting to zero accumulated parameter gradients between mini-batch iterations in autograd frameworks (`optimizer.zero_grad()`) silently adds the previous batch's gradients onto the new batch's gradients. Mutating a cached activation in place (such as in-place ReLU on a tensor still needed by another branch) corrupts the backward pass or raises an autograd version-counter error. When running finite-difference gradient checks on a ReLU network, perturbations `w + eps` and `w - eps` can straddle the non-differentiable kink at `z = 0`, where the left slope (0) and right slope (1) disagree and create a spurious mismatch with the one-sided analytical subgradient.

## Diagrams

![A graph showing forward solid arrows from X and W1 to Z1, through ReLU to H1, and with W2 to logits and Loss, paired with dashed reverse arrows carrying dlogits, dW2, dH1, dZ1, and dW1 back to parameters.](./assets/diagrams/computation-graphs-and-backpropagation-picture-1.svg)

## Connections

- **Interactive lesson:** [Computation graphs and backpropagation on Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md)
- **Previous in unit:** [Loss functions and softmax cross-entropy](./loss-functions-and-softmax-cross-entropy.md)
- **Next in unit:** [Weight initialization and gradient flow](./weight-initialization-and-gradient-flow.md)
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Using the forward affine layer definition Z = XW + b and output tensor shape (N, D_out) to derive and shape-check the backward gradients dW, db, and dX.
- **Builds on:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Applying the Chain Rule (dL/dx = (dL/dy) * (dy/dx)) to propagate upstream derivatives backward through composed operations.
- **Comes back in:** [Weight initialization and gradient flow](../../deep-learning/neural-foundations-and-backpropagation/weight-initialization-and-gradient-flow.md) — Apply the ReLU mask and multiply by `W.T` at each layer of the backward pass to trace how the initial weight scale can make gradient norms shrink or grow exponentially with depth.
- **Comes back in:** [Learning rate schedules and gradient clipping](../../deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping.md) — Computing the global L2 norm across all parameter gradients after backpropagation populates them and before the optimizer steps.
- **Comes back in:** [RNNs, BPTT, and vanishing gradients](../../deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients.md) — Applying reverse-mode differentiation and summing local gradient contributions across every time step where a shared weight matrix fans out in an unrolled computation graph.
- **Comes back in:** [Autoencoders and variational autoencoders](../../deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders.md) — Expressing latent sampling as deterministic operations z = mu + sigma * eps so standard backpropagation can propagate local derivatives dz/dmu = 1 and dz/dsigma = eps into encoder weights.
