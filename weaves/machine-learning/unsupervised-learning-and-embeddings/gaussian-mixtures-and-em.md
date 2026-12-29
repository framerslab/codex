---
id: d38db2be-1b03-5fc9-8130-ae71af98da67
slug: gaussian-mixtures-and-em
title: Gaussian mixtures and EM
summary: Hard clustering forces every border point into one group and struggles when clusters overlap
  or stretch into tilted ellipses.
extractiveSummary: Hard clustering forces every border point into one group and struggles when clusters
  overlap or stretch into tilted ellipses.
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
  - machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering
  - machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Gaussian mixtures and EM

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Unsupervised learning and embeddings on [Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Hard clustering forces every border point into one group and struggles when clusters overlap or stretch into tilted ellipses. A **Gaussian Mixture Model (GMM)** models the data distribution as a weighted sum of `K` multivariate Gaussians: `p(x) = ∑_k π_k · N(x | μ_k, Σ_k)`, where mixing weights `π_k ≥ 0` sum to 1, `μ_k` is each component's mean, and covariance matrix `Σ_k` controls its elliptical shape and orientation.

## Core Rule

Use `GaussianMixture` when clusters have elliptical shapes, unequal spreads, or overlapping boundaries; choose `covariance_type` (`full`, `tied`, `diag`, or `spherical`) based on sample size, dimensionality, and feature correlation, and select `n_components` and `covariance_type` by minimizing BIC or maximizing held-out log-likelihood.

## Key Steps

1. Standardize features and configure `GaussianMixture(init_params="kmeans", n_init=5)` so each of 5 restarts runs EM from k-means seeds.
2. In the E-step, compute `r_{ik} = π_k N(x_i | μ_k, Σ_k) / ∑_j π_j N(x_i | μ_j, Σ_j)` in log-space (`logsumexp`) for numerical stability.
3. In the M-step, compute effective cluster count `N_k = ∑_i r_{ik}`, then update `π_k = N_k / n`, `μ_k = (1/N_k) ∑_i r_{ik} x_i`, and `Σ_k`.
4. After EM completes across restarts (keeping the highest-log-likelihood fit for each model), compare `gmm.bic(X)` across candidate component counts `K` and covariance types (`full`, `tied`, `diag`, `spherical`).
5. Use `gmm.predict_proba(X)` for soft memberships and `gmm.score_samples(X)` to flag low-density outliers.

## Watch Out

In unconstrained maximum-likelihood GMMs, a single Gaussian component can collapse onto one training point (`μ_k = x_i`, `Σ_k → 0`), driving its likelihood density toward `+∞` (a **singularity**). Libraries guard against this by adding a tiny positive diagonal floor `reg_covar` (for example `1e-6`) to every covariance matrix during the M-step.

## Diagrams

![A cycle flowchart starting from Init params, flowing into E-step (compute soft responsibilities r_ik), then M-step (update weights, means, covariances), then Converged? diamond; No loops back to E-step and Yes exits to Final GMM.](./assets/diagrams/gaussian-mixtures-and-em-picture-1.svg)

## Connections

- **Interactive lesson:** [Gaussian mixtures and EM on Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em.md)
- **Previous in unit:** [k-means and hierarchical clusters](./k-means-and-hierarchical-clustering.md)
- **Next in unit:** [PCA, SVD, and embeddings](./pca-svd-and-dimensionality-reduction.md)
- **Builds on:** [k-means and hierarchical clusters](../../machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering.md) — GMM responsibilities reduce to k-means' hard nearest-centroid assignment under shared spherical covariance σ² I with fixed positive mixing weights as σ → 0, provided the nearest centroid is unique.
- **Builds on:** [MLE, MAP, and Gaussian priors](../../machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md) — GMMs are fit by maximum likelihood: with latent cluster labels the observed-data log-likelihood has no closed-form maximizer, so EM optimizes it iteratively.
