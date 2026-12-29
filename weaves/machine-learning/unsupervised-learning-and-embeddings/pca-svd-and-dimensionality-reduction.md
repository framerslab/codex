---
id: dc6eee99-7fd9-52c1-be63-7047a4a9892a
slug: pca-svd-and-dimensionality-reduction
title: PCA, SVD, and embeddings
summary: 'In high dimensions, the **curse of dimensionality** changes Euclidean geometry: volume expands
  exponentially, data points grow sparse, and distances between nearest and farthest neighbors converge.'
extractiveSummary: 'In high dimensions, the **curse of dimensionality** changes Euclidean geometry: volume
  expands exponentially, data points grow sparse, and distances between nearest and farthest neighbors
  converge.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - unsupervised-learning-and-embeddings
tags:
- computing
- distilled-summary
- machine-learning
- quarry-school
- unsupervised-learning-and-embeddings
relationships:
  prerequisites: &id001
  - machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em
  - linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca
  - linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# PCA, SVD, and embeddings

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Unsupervised learning and embeddings on [Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In high dimensions, the **curse of dimensionality** changes Euclidean geometry: volume expands exponentially, data points grow sparse, and distances between nearest and farthest neighbors converge. **Dimensionality reduction** projects `d`-dimensional data into a compact `k`-dimensional subspace (`k << d`), and **Principal Component Analysis (PCA)** retains the orthogonal linear directions of maximal sample variance.

## Core Rule

Center features (and standardize when feature units differ) before fitting PCA via SVD. In supervised evaluation, fit centering, scaling, and PCA strictly on training data (inside a `Pipeline` or via separate train `.fit` and test `.transform` calls) and check downstream validation metrics rather than raw variance alone.

## Key Steps

1. Center each numeric feature on the training set (and standardize with `StandardScaler()` when feature units differ), fitting any scaling or `PCA` strictly on training rows inside a `Pipeline` before transforming validation or test sets.
2. Verify the SVD equivalence on the same preprocessed matrix `X_s` (standardized or centered): run `U, s, Vt = np.linalg.svd(X_s, full_matrices=False)` and compare the retained prefix `(s**2 / np.sum(s**2))[:pca.n_components_]` against `pca.explained_variance_ratio_`.
3. To choose a compression target explicitly, fit full `PCA()` (or compute SVD) on the training data, inspect the full cumulative explained-variance curve (`explained_variance_ratio_.cumsum()`), and then retain the smallest prefix `k` reaching your target variance.
4. Evaluate reconstruction error `||X_c − Z V_k^T||²` to quantify how much information dropping `d − k` components discards.
5. Do not assume PCA improves supervised accuracy; compare a PCA workflow against regularized models on full features.

## Watch Out

Because PCA ignores labels `y`, dropping low-variance principal components can silently erase the exact direction that separates two classes. Likewise, fitting `PCA` on unstandardized mixed-unit features points PC1 along whichever column has the largest numeric scale (such as salary in dollars over age in years).

## Diagrams

![A bar chart of cumulative variance explained (%) across principal components: PC1 explains 52%, PC2 reaches 78%, PC3 reaches 90%, PC4 reaches 96%, and PC5 reaches 100%.](./assets/diagrams/pca-svd-and-dimensionality-reduction-picture-1.svg)

## Connections

- **Interactive lesson:** [PCA, SVD, and embeddings on Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction.md)
- **Previous in unit:** [Gaussian mixtures and EM](./gaussian-mixtures-and-em.md)
- **Builds on:** [Singular value decomposition and PCA](../../linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca.md) — PCA computes orthogonal principal axes and variance explained directly from the SVD of the centered matrix.
- **Builds on:** [Orthogonal subspaces and projections](../../linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md) — Truncated PCA projects centered data orthogonally onto the top-k subspace to minimize reconstruction error.
- **Builds on:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — Centering, optional StandardScaler standardization, and PCA are fitted strictly on training rows inside a Pipeline so test observations do not leak into the learned mean and projection axes.
