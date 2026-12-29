---
id: 9f04365a-8012-5897-8fed-fffbc5e3039a
slug: learning-rate-schedules-and-gradient-clipping
title: Learning rate schedules and gradient clipping
summary: 'A fixed **learning rate** applies one constant step-size multiplier from the first update to
  the last: large values take wide steps across flat plateaus while producing larger step-to-step oscillations
  around narrow...'
extractiveSummary: 'A fixed **learning rate** applies one constant step-size multiplier from the first
  update to the last: large values take wide steps across flat plateaus while producing larger step-to-step
  oscillations around narrow...'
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
  - deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/optimization-regularization-and-normalization/regularization-dropout-and-early-stopping
  - deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Learning rate schedules and gradient clipping

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Optimization, regularization, and normalization on [Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A fixed **learning rate** applies one constant step-size multiplier from the first update to the last: large values take wide steps across flat plateaus while producing larger step-to-step oscillations around narrow minima, whereas small values move slowly across early plateaus while taking finer steps later. A **learning rate schedule** varies `eta(t)` deterministically as a function of step or epoch `t`.

## Core Rule

Advance per-step schedulers once per optimizer update (not once per micro-batch under gradient accumulation), clip gradients by global L2 norm after backward and before `optimizer.step()`, and inspect pre-clip norms to distinguish isolated spikes from sustained gradient growth.

## Key Steps

1. Choose `total_steps` equal to total optimizer updates across the full run and set `warmup_steps` to roughly 2% to 10% of `total_steps` (for example, 5 warmup steps in a 100-step run).
2. Compute `lr(t)` linearly during warmup and via the cosine half-wave with `progress = (step - warmup_steps) / (total_steps - 1 - warmup_steps)` so the final step `total_steps - 1` reaches `lr_min`.
3. After backpropagation completes, compute the global L2 norm across all parameter gradients as one concatenated vector.
4. If `raw_norm > max_norm`, scale every gradient tensor by `max_norm / raw_norm` (leaving gradients untouched whenever `raw_norm <= max_norm`) and log the pre-clip norm before stepping the optimizer.

## Watch Out

Stepping an epoch-based scheduler inside the inner mini-batch loop collapses a 50-epoch schedule into the first 50 batches, driving the learning rate to `lr_min` almost immediately. Separately, if a gradient already contains `NaN` or `Inf`, `clip_grad_norm` cannot recover finite numbers because `max_norm / inf` or `nan` propagates invalid weights into the next step.

## Diagrams

![A flow diagram showing step counter t feeding a Warmup + Cosine LR scheduler to produce lr_t, while raw gradients g pass through a Global L2 Norm Check that scales g by max_norm / ||g|| when ||g|| exceeds max_norm before entering the Optimizer step.](./assets/diagrams/learning-rate-schedules-and-gradient-clipping-picture-1.svg)

## Connections

- **Interactive lesson:** [Learning rate schedules and gradient clipping on Quarry School](https://quarry.school/courses/deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping.md)
- **Previous in unit:** [SGD, momentum, and adaptive optimizers](./sgd-momentum-and-adaptive-optimizers.md)
- **Next in unit:** [Regularization, dropout, and early stopping](./regularization-dropout-and-early-stopping.md)
- **Builds on:** [SGD, momentum, and adaptive optimizers](../../deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md) — Relying on how adaptive optimizers such as Adam/AdamW keep zero-initialized per-parameter first- and second-moment buffers (m_t, v_t) that need several steps to accumulate gradient statistics, which explains why linear warmup starts with a small learning rate.
- **Builds on:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Computing the global L2 norm across all parameter gradients after backpropagation populates them and before the optimizer steps.
- **Comes back in:** [RNNs, BPTT, and vanishing gradients](../../deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients.md) — Applying global L2 gradient clipping (rescaling g by theta / ||g||_2 when ||g||_2 > theta) to cap exploding recurrent gradients without changing direction.
