---
id: cd1c5c73-d45d-51dd-bd1c-dd8e3096b79c
slug: computational-graphs-and-backprop
title: Backpropagation and chain rule
summary: A neural network with millions of parameters cannot estimate derivatives by perturbing each weight
  separately (which would require millions of forward passes per step).
extractiveSummary: A neural network with millions of parameters cannot estimate derivatives by perturbing
  each weight separately (which would require millions of forward passes per step).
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
  - machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Backpropagation and chain rule

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Neural networks and responsible ML on [Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A neural network with millions of parameters cannot estimate derivatives by perturbing each weight separately (which would require millions of forward passes per step). **Backpropagation** is **reverse-mode automatic differentiation** over a **computational graph**: one **forward pass** computes and caches intermediate node values from inputs to scalar loss `L`, and one **backward pass** applies the multivariable **chain rule** in reverse topological order to compute `dL / dW` for *every* weight simultaneously at roughly the cost of two forward passes.

## Core Rule

Cache forward activations needed for local derivatives, accumulate (sum) gradients at fan-out branches, clip exploding gradient norms if needed, and verify custom analytic gradients with central finite differences before training.

## Key Steps

1. Draw the computational graph breaking a layer into elementary ops (`matmul`, `add`, `ReLU`, `loss`).
2. Run the forward pass and store each intermediate tensor required by its local derivative (`x` for `w*x`, mask `z > 0` for ReLU).
3. Start at the scalar loss with `dL / dL = 1` and propagate `upstream * local` backward node by node.
4. Check every gradient tensor's shape: `dL / dW` must match `W.shape` identically.
5. Validate hand-derived gradients with central differences `(L(w + 1e-4) − L(w − 1e-4)) / 2e-4` expecting relative error under `1e-6`.

## Watch Out

In PyTorch and similar autograd engines, calling `loss.backward()` **accumulates** (`+=`) into existing `.grad` buffers rather than overwriting them. Forgetting `optimizer.zero_grad()` inside the training loop silently sums gradients across batches forever, causing training loss to oscillate or diverge inexplicably.

## Diagrams

![Four sequential stage tiles showing: 1. Forward z (1.5*2 - 1 = 2), 2. ReLU + Loss (0.5*(2-5)^2=4.5), 3. Local grad (dL/dz = -3.0), and 4. Chain rule (dL/dw = -6.0).](./assets/diagrams/computational-graphs-and-backprop-picture-1.svg)

## Connections

- **Interactive lesson:** [Backpropagation and chain rule on Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop.md)
- **Previous in unit:** [MLPs and nonlinear activations](./mlps-activations-and-forward-pass.md)
- **Next in unit:** [Adam, dropout, and normalization](./training-deep-nets-adam-and-norm.md)
- **Builds on:** [MLPs and nonlinear activations](../../machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md) — Backpropagation differentiates through the affine layers and ReLU activations computed in the forward pass.
- **Comes back in:** [Adam, dropout, and normalization](../../machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm.md) — Monitoring gradient norms in the first epoch and adding gradient clipping when loss spikes applies backpropagation's analysis of exploding gradient norms across deep layers.
