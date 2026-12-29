---
id: 6b7e13e0-ba7c-547f-805c-5ff0a6797468
slug: mlps-activations-and-forward-pass
title: MLPs and nonlinear activations
summary: A single linear layer `z = W x + b` can only cut feature space with one flat hyperplane, making
  even the two-bit **XOR** pattern (`(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0`) impossible to separate.
extractiveSummary: A single linear layer `z = W x + b` can only cut feature space with one flat hyperplane,
  making even the two-bit **XOR** pattern (`(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0`) impossible to separate.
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
  - machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy
  - linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop
  - machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# MLPs and nonlinear activations

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Neural networks and responsible ML on [Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A single linear layer `z = W x + b` can only cut feature space with one flat hyperplane, making even the two-bit **XOR** pattern (`(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0`) impossible to separate. Stacking two linear layers without a nonlinearity changes nothing, because `W₂ (W₁ x + b₁) + b₂ = (W₂ W₁) x + (W₂ b₁ + b₂)` collapses back into a single affine map.

## Core Rule

Place a nonlinear activation (such as ReLU or GELU) between affine layers wherever nonlinear representation is needed, break hidden-unit symmetry (commonly via scaled random initialization rather than identical all-zero parameters), and return raw logits from the final classification layer for numerically stable cross-entropy.

## Key Steps

1. Track tensor shapes explicitly at every layer: batch `X` of shape `(B, d_in)` times `W₁` of shape `(d_in, H)` gives hidden matrix `(B, H)`.
2. Use ReLU (`np.maximum(0, Z)`) or GELU in hidden layers rather than sigmoid so positive gradients stay alive.
3. Initialize weights randomly (He init for ReLU, Xavier/Glorot for tanh) and biases to zero so hidden neurons learn distinct features.
4. Return raw unnormalized logits from the final layer and fuse softmax/sigmoid into the cross-entropy loss function.
5. Verify a new network by checking that it can overfit a tiny 10-row batch to near-zero loss before training on full data.

## Watch Out

Initializing hidden units in symmetric configurations (such as setting every weight matrix and bias to zero) causes hidden units in a layer to compute identical activations and receive identical gradients under gradient descent, keeping them identical (**symmetry trap**). Scaled random weight initialization (or distinct deterministic initializations) breaks that symmetry.

## Diagrams

![A left-to-right feedforward network diagram showing inputs x1 and x2 connecting to hidden ReLU neurons h1 and h2, which combine into output y_hat.](./assets/diagrams/mlps-activations-and-forward-pass-picture-1.svg)

## Connections

- **Interactive lesson:** [MLPs and nonlinear activations on Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md)
- **Next in unit:** [Backpropagation and chain rule](./computational-graphs-and-backprop.md)
- **Builds on:** [Logistic regression and softmax](../../machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy.md) — Neural classifiers generalize linear logits by stacking nonlinear hidden layers ahead of sigmoid or softmax outputs.
- **Builds on:** [Matrix multiplication and transposes](../../linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes.md) — Each batched MLP forward pass multiplies activation matrices by layer weight matrices with tracked shapes.
- **Comes back in:** [Backpropagation and chain rule](../../machine-learning/neural-networks-and-responsible-ml/computational-graphs-and-backprop.md) — Backpropagation differentiates through the affine layers and ReLU activations computed in the forward pass.
- **Comes back in:** [CNNs and self-attention basics](../../machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition.md) — CNNs replace a dense MLP layer over a flattened image (one weight per input value per neuron) with small k × k kernels shared across every spatial position.
