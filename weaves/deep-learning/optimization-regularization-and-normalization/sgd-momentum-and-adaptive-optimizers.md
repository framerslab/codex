---
id: 574d6dc0-5acc-5279-9ee6-7d8120299b62
slug: sgd-momentum-and-adaptive-optimizers
title: SGD, momentum, and adaptive optimizers
summary: Mini-batch **stochastic gradient descent (SGD)** estimates the full-dataset gradient from a small
  batch of `B` examples and steps `w <- w - eta * g`.
extractiveSummary: Mini-batch **stochastic gradient descent (SGD)** estimates the full-dataset gradient
  from a small batch of `B` examples and steps `w <- w - eta * g`.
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
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping
  - deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping
  - deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# SGD, momentum, and adaptive optimizers

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Optimization, regularization, and normalization on [Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Mini-batch **stochastic gradient descent (SGD)** estimates the full-dataset gradient from a small batch of `B` examples and steps `w <- w - eta * g`. Deep loss landscapes typically exhibit **ill-conditioning**: curvature is steep along some parameter axes and nearly flat along others. A single global learning rate `eta` small enough to avoid bouncing across the steep ravine walls moves very slowly along the flat valley floor.

## Core Rule

Use AdamW for dense gradients with uneven per-parameter scales (such as transformers; note PyTorch AdamW expects dense gradient tensors) or SGD with momentum for normalized convolutional stacks, exclude bias vectors and normalization scale parameters from weight decay, and account for optimizer state memory (1 buffer per parameter for momentum, 2 buffers for AdamW).

## Key Steps

1. Separate trainable parameters into a decayed group (2D+ weights) and a non-decayed group (1D biases and normalization scales).
2. Initialize first-moment (`m`) and second-moment (`v`) state buffers to zero with the exact shape of each parameter tensor.
3. At step `t >= 1`, update `m` and `v`, divide by `1 - beta1^t` and `1 - beta2^t`, and verify `eps` (commonly `1e-8`) stays non-zero.
4. Apply the decoupled decay `w = w - lr * wd * w` alongside the adaptive moment step rather than adding `wd * w` into `g`.

## Watch Out

Copying an SGD learning rate (such as `0.1`) directly into Adam or AdamW usually destabilizes training on the first few iterations because Adam divides by `sqrt(v_hat)`, turning even small gradients into steps of size approximately `lr`. Conversely, using Adam's default `lr = 1e-3` inside plain SGD often makes training appear frozen when gradients are small.

## Diagrams

![A flowchart showing gradient g_t updating first moment m_t and second moment v_t, dividing by bias-correction factors to get m_hat and v_hat, computing the adaptive subtraction -eta * m_hat / (sqrt(v_hat) + eps), computing the decoupled decay subtraction -eta * lambda * w from pre-update w, and combining them with w to produce w_next = w - eta * m_hat / (sqrt(v_hat) + eps) - eta * lambda * w.](./assets/diagrams/sgd-momentum-and-adaptive-optimizers-picture-1.svg)

## Connections

- **Interactive lesson:** [SGD, momentum, and adaptive optimizers on Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md)
- **Next in unit:** [Learning rate schedules and gradient clipping](./learning-rate-schedules-and-gradient-clipping.md)
- **Builds on:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Applying the power and constant-multiple differentiation rules to differentiate the quadratic objective 0.5 * (w[0]^2 + 40 * w[1]^2) into its exact gradient (w[0], 40 * w[1]).
- **Comes back in:** [Learning rate schedules and gradient clipping](../../deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping.md) — Relying on how adaptive optimizers such as Adam/AdamW keep zero-initialized per-parameter first- and second-moment buffers (m_t, v_t) that need several steps to accumulate gradient statistics, which explains why linear warmup starts with a small learning rate.
- **Comes back in:** [Regularization, dropout, and early stopping](../../deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping.md) — Applying decoupled weight decay by multiplying parameters by (1 - eta * lambda) on each update step.
- **Comes back in:** [Mixed precision, gradient accumulation, and memory](../../deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory.md) — Counting Adam's two FP32 moment state buffers (first moment m and second moment v) alongside weights and gradients to compute the 16-bytes-per-parameter (`16 * P` bytes total) static footprint.
