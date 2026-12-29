---
id: e73efe7e-144d-5619-9ef2-e29d0466e197
slug: training-deep-nets-adam-and-norm
title: Adam, dropout, and normalization
summary: Plain mini-batch SGD uses one shared step size across deep layers with very different curvatures.
extractiveSummary: Plain mini-batch SGD uses one shared step size across deep layers with very different
  curvatures.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - neural-networks-and-responsible-ml
tags:
- computing
- distilled-summary
- machine-learning
- neural-networks-and-responsible-ml
- quarry-school
relationships:
  prerequisites: &id001
  - machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Adam, dropout, and normalization

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Neural networks and responsible ML on [Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Plain mini-batch SGD uses one shared step size across deep layers with very different curvatures. **Momentum** keeps a velocity average `v_t = β v_{t−1} + g_t`. **Adam** (and **AdamW**, which decouples L2 weight decay from adaptive scaling) maintains bias-corrected exponential averages of *both* the gradient mean `m_t` (`β₁ = 0.9`) and squared gradient `v_t` (`β₂ = 0.999`), updating each parameter by `lr · m_hat / (√v_hat + eps)` to scale steps per parameter.

## Core Rule

Common starting points use AdamW (`lr ≈ 1e-3` for MLPs/CNNs, `1e-4` to `3e-4` for Transformers), BatchNorm for large-batch CNNs, and LayerNorm for small batches or sequences; switch to standard evaluation mode before validation or inference so dropout turns off and BatchNorm uses stored running statistics when tracking is enabled (BatchNorm configured without tracking uses batch statistics in evaluation mode too).

## Key Steps

1. Pick AdamW with warmup + cosine learning-rate decay as your default neural optimizer before trying tuned SGD with momentum.
2. Use `BatchNorm` when mini-batches are large and homogeneous (images), or `LayerNorm` whenever batch sizes are small or sequence lengths vary.
3. Add dropout (`p = 0.1` to `0.5`) to dense layers only after confirming the network has enough capacity to fit training data.
4. Toggle `.train()` during training epochs and `.eval()` (plus no-grad mode) during every validation and test pass.
5. Monitor gradient norms and loss curves during the first epoch; if loss spikes, add gradient clipping or cut the learning rate by 3×.

## Watch Out

Forgetting to call `model.eval()` before scoring validation or test sets leaves standard **dropout randomly zeroing neurons** and makes **BatchNorm (when tracking running statistics) normalize using test-batch statistics**, producing non-deterministic predictions and inconsistent evaluation scores across batch sizes.

## Diagrams

![A two-series line chart of validation loss across epochs 0 to 10: Adam drops from 95 to 18 by epoch 6 and reaches 14 at epoch 10, while plain SGD descends from 95 to 42 at epoch 10.](./assets/diagrams/training-deep-nets-adam-and-norm-picture-1.svg)

## Connections

- **Interactive lesson:** [Adam, dropout, and normalization on Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm.md)
- **Previous in unit:** [Backpropagation and chain rule](./computational-graphs-and-backprop.md)
- **Next in unit:** [CNNs and self-attention basics](./cnns-and-self-attention-intuition.md)
- **Builds on:** [Backpropagation and chain rule](../../machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop.md) — Monitoring gradient norms in the first epoch and adding gradient clipping when loss spikes applies backpropagation's analysis of exploding gradient norms across deep layers.
- **Builds on:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Momentum and Adam improve upon plain mini-batch SGD when layers exhibit uneven curvatures.
