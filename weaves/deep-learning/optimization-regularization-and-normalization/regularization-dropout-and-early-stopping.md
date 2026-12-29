---
id: 89a97df6-111f-52b0-8a95-5eee83dacfb9
slug: regularization-dropout-and-early-stopping
title: Regularization, dropout, and early stopping
summary: Overparameterized neural networks can fit training labels closely while scoring worse on held-out
  examples, producing a **generalization gap** between training loss and validation loss.
extractiveSummary: Overparameterized neural networks can fit training labels closely while scoring worse
  on held-out examples, producing a **generalization gap** between training loss and validation loss.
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
  - deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping
  - deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers
  - deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Regularization, dropout, and early stopping

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Optimization, regularization, and normalization on [Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Overparameterized neural networks can fit training labels closely while scoring worse on held-out examples, producing a **generalization gap** between training loss and validation loss. Regularization techniques add parameter penalties, stochastic masks, input transforms, target smoothing, or stopping criteria during training, trading higher training loss against constrained effective capacity.

## Core Rule

Always toggle `model.train()` before training loops and `model.eval()` before validation or test inference, apply the exact same dropout mask `m / (1 - p)` during backpropagation as in the forward pass, and checkpoint the best validation weights whenever early stopping is enabled.

## Key Steps

1. Track both training loss and validation loss every epoch to spot where validation loss flattens or rises while training loss continues falling.
2. Apply decoupled weight decay to weight matrices (typically `1e-4` to `1e-2`) while excluding 1D biases and normalization scales.
3. Insert inverted dropout (`p` often `0.1` to `0.5`) on high-parameter linear blocks during training and disable it cleanly in `eval()` mode.
4. When using label smoothing (`eps` typically `0.05` to `0.1`), expect a higher minimum possible training cross-entropy floor equal to the entropy of the smoothed target distribution.

## Watch Out

Leaving a model in training mode during validation or production inference keeps dropout masks active, injecting random noise into predictions and making repeated calls on the same input return different answers. Another common mistake is adding strong dropout and heavy weight decay when the model is already underfitting (high training error), which shrinks capacity further instead of addressing bias.

## Diagrams

![A two-branch forward flowchart comparing training mode and evaluation mode for inverted dropout: in training mode, activation h is multiplied by m / (1 - p) before passing to the next layer; in evaluation mode, h passes unchanged to the next layer.](./assets/diagrams/regularization-dropout-and-early-stopping-picture-1.svg)

## Connections

- **Interactive lesson:** [Regularization, dropout, and early stopping on Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping.md)
- **Previous in unit:** [Learning rate schedules and gradient clipping](./learning-rate-schedules-and-gradient-clipping.md)
- **Next in unit:** [Batch, layer, and RMS normalization](./batch-layer-and-rms-normalization.md)
- **Builds on:** [SGD, momentum, and adaptive optimizers](../../deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md) — Applying decoupled weight decay by multiplying parameters by (1 - eta * lambda) on each update step.
- **Builds on:** [Loss functions and softmax cross-entropy](../../deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md) — Analyzing how cross-entropy on hard one-hot targets rewards unbounded logit gaps, motivating label smoothing.
