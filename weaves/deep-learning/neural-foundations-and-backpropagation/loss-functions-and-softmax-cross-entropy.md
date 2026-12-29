---
id: 29b226fc-cedb-5272-95fb-0be8baaa4cb3
slug: loss-functions-and-softmax-cross-entropy
title: Loss functions and softmax cross-entropy
summary: A **loss function** turns model predictions and ground-truth targets into a single scalar objective
  that gradients can minimize.
extractiveSummary: A **loss function** turns model predictions and ground-truth targets into a single
  scalar objective that gradients can minimize.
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
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  - deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping
  - deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention
  - deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Loss functions and softmax cross-entropy

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Neural foundations and backpropagation on [Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **loss function** turns model predictions and ground-truth targets into a single scalar objective that gradients can minimize. For continuous targets, mean squared error (MSE) squares residuals `(y_hat - y)^2` and weights large outliers quadratically, whereas **Huber loss** behaves quadratically near zero error and linearly beyond a threshold `delta`.

## Core Rule

Pass raw logits (never pre-softmaxed probabilities) into fused cross-entropy or binary-cross-entropy-with-logits routines, apply row-maximum subtraction only to multi-class softmax (never shift binary logits passed to sigmoid, because sigmoid probabilities change under a shift), and verify that batch reduction (`mean` vs `sum`) matches your learning rate scaling.

## Key Steps

1. For multi-class classification, keep the final layer as a raw affine projection producing logits of shape `(N, K)` (binary tasks instead pass unshifted `(N, 1)` logits to `BCEWithLogits`).
2. For multi-class softmax, compute `m = np.max(logits, axis=1, keepdims=True)` and subtract `m` from each row so the largest shifted entry equals 0.
3. Evaluate `log_probs = shifted - np.log(np.sum(np.exp(shifted), axis=1, keepdims=True))`, gather `-log_probs[row, target]` per example, and average across the `N` batch rows to obtain the scalar batch-mean loss.
4. Compute the gradient of that batch-mean loss directly as `(probs - one_hot(targets)) / N` with `probs = np.exp(log_probs)` without differentiating through separate `exp` and `log` passes.

## Watch Out

Applying `softmax` inside the model's `forward()` method and then passing those probabilities into a framework's `CrossEntropyLoss` applies softmax a second time. Because probabilities sit inside `[0, 1]`, the second softmax compresses every score toward `1 / K`, flattening gradients and stalling training even when no runtime error is raised.

## Diagrams

![A left-to-right diagram showing raw logits z flowing into a shift block s = z - max(z), then into softmax probabilities p = exp(s) / sum(exp(s)), then into cross-entropy loss L = -mean(log(p_y)), with a dashed backward arrow showing dL/dz = (p - y) / N.](./assets/diagrams/loss-functions-and-softmax-cross-entropy-picture-1.svg)

## Connections

- **Interactive lesson:** [Loss functions and softmax cross-entropy on Quarry School](https://quarry.school/courses/deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md)
- **Previous in unit:** [Tensors, affine layers, and activations](./tensors-affine-layers-and-activations.md)
- **Next in unit:** [Computation graphs and backpropagation](./computation-graphs-and-backpropagation.md)
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Leaving the final affine layer linear so it emits unbounded raw logits z for downstream multi-class classification losses.
- **Comes back in:** [Regularization, dropout, and early stopping](../../deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping.md) — Analyzing how cross-entropy on hard one-hot targets rewards unbounded logit gaps, motivating label smoothing.
- **Comes back in:** [Scaled dot-product and multi-head attention](../../deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md) — Applying numerically stable softmax with row-maximum logit subtraction to turn attention score rows into probability weights.
- **Comes back in:** [GANs and diffusion models](../../deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models.md) — Using mean squared error (MSE) as the regression loss objective to train the DDPM noise predictor eps_theta(x_t, t) against Gaussian noise eps.
