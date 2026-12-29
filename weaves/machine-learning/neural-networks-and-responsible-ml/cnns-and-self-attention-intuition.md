---
id: 69d19007-d938-57b3-abd0-430dac1a77f2
slug: cnns-and-self-attention-intuition
title: CNNs and self-attention basics
summary: Flattening a `224 × 224 × 3` image into a dense MLP layer requires 150,528 inputs per neuron,
  producing millions of position-specific weights with no built-in spatial bias.
extractiveSummary: Flattening a `224 × 224 × 3` image into a dense MLP layer requires 150,528 inputs per
  neuron, producing millions of position-specific weights with no built-in spatial bias.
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
  - machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm
  - machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# CNNs and self-attention basics

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Neural networks and responsible ML on [Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Flattening a `224 × 224 × 3` image into a dense MLP layer requires 150,528 inputs per neuron, producing millions of position-specific weights with no built-in spatial bias. **Convolutional Neural Networks (CNNs)** encode two **spatial inductive biases**: **locality** (small `k × k` kernels inspect neighboring pixels) and **weight sharing / translation equivariance** (sliding the same kernel across every spatial position applies identical weights across the image). Output spatial width follows `floor((H + 2 P − K) / S) + 1` for input size `H`, padding `P`, kernel `K`, and stride `S`, while **pooling** or strided convolutions downsample maps to widen the receptive field.

## Core Rule

Use CNNs when local spatial structure and weight sharing match the data, use self-attention when direct all-pairs sequence interactions are needed, divide `Q K^T` by `√d_k` in standard scaled dot-product attention (other attention formulations can use different scaling or none), and consider fine-tuning pretrained backbones on small vision or language datasets.

## Key Steps

1. Check output dimensions of a 2D convolution using `out = (H + 2 * P - K) // S + 1` before wiring linear heads.
2. Notice parameter efficiency: a `3 × 3` filter over 3 channels uses only `27` weights across an entire image regardless of resolution.
3. Implement scaled dot-product attention in 3 lines of NumPy: `scores = Q @ K.T / np.sqrt(d_k)`, `weights = softmax(scores)`, `out = weights @ V`.
4. Add causal masking (`−∞` above the main diagonal before softmax) when predicting the next token so positions cannot peek ahead.
5. Fine-tune a pretrained CNN or Transformer backbone whenever your labeled image or text dataset is small.

## Watch Out

Omitting the `1 / √d_k` scale factor in standard scaled dot-product attention when `d_k` is large (such as 64 or 128) inflates dot-product magnitudes so softmax concentrates almost 100% weight on a single key, shrinking gradients for other tokens. Also remember that self-attention alone sees a bag of vectors unless positional information is added.

## Diagrams

![A left-to-right flowchart showing Queries and Keys entering a scaled dot-product scoring box, passing through a Softmax weights box, and combining with Values in a Weighted sum box.](./assets/diagrams/cnns-and-self-attention-intuition-picture-1.svg)

## Connections

- **Interactive lesson:** [CNNs and self-attention basics on Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition.md)
- **Previous in unit:** [Adam, dropout, and normalization](./training-deep-nets-adam-and-norm.md)
- **Next in unit:** [Error analysis, drift, and SHAP](./error-analysis-fairness-and-drift.md)
- **Builds on:** [MLPs and nonlinear activations](../../machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md) — CNNs replace a dense MLP layer over a flattened image (one weight per input value per neuron) with small k × k kernels shared across every spatial position.
- **Builds on:** [Dot products, norms, and angles](../../linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md) — Scaled dot-product self-attention scores pairwise query-key relevance with dot products (Q K^T) divided by the constant √d_k.
