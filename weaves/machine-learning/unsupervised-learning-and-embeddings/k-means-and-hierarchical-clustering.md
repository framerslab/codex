---
id: 251050b3-c443-5060-a284-ad88f45c9079
slug: k-means-and-hierarchical-clustering
title: k-means and hierarchical clusters
summary: When labels `y` do not exist, **clustering** groups similar observations together based on feature
  geometry.
extractiveSummary: When labels `y` do not exist, **clustering** groups similar observations together based
  on feature geometry.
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
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# k-means and hierarchical clusters

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Unsupervised learning and embeddings on [Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When labels `y` do not exist, **clustering** groups similar observations together based on feature geometry. **k-means** partitions `n` points into `K` clusters by minimizing **inertia** (within-cluster sum of squared Euclidean distances to each centroid `μ_k`). Lloyd's algorithm alternates two steps until assignments stop changing: assign every point to its nearest centroid, then recompute each centroid as the mean of its assigned points. Because the objective is non-convex, **k-means++** chooses the first centroid uniformly and samples each subsequent centroid with probability proportional to its squared distance to the nearest existing centroid; running multiple restarts allows comparing final inertia values across initializations and keeping the lowest-inertia partition.

## Core Rule

Standardize numeric features before Euclidean clustering when columns have different units or scales, initialize k-means with `k-means++` across multiple restarts, and evaluate candidate `K` using silhouette scores and domain interpretability rather than raw inertia alone.

## Key Steps

1. Scale numeric features with `StandardScaler` when columns use different units so one large-unit column does not dictate distance calculations.
2. Fit `KMeans(n_clusters=K, init="k-means++", n_init=10, random_state=42)` separately for each candidate `K` (for example `2` to `8`), keeping the lowest-inertia restart within each `K`.
3. Plot both inertia (elbow) and `silhouette_score` across `K` to identify well-separated groupings.
4. If you scaled features in step 1, apply `scaler.inverse_transform(...)` to inspect cluster centroids in original units.
5. Use `AgglomerativeClustering(n_clusters=None, distance_threshold=0, linkage="ward")` on moderate datasets to build the full merge tree (`children_` and `distances_`) for plotting a dendrogram without fixing `K` upfront.

## Watch Out

Running k-means on unstandardized features (for example annual income in tens of thousands beside age in decades) makes the high-variance column control 99% of every Euclidean distance, effectively clustering on one variable alone. Because Euclidean nearest-centroid assignment partitions space into convex polyhedral Voronoi cells (which are isotropic around centroids in Euclidean distance), elongated ellipses or uneven cluster sizes often split badly under k-means.

## Diagrams

![A scatter plot of 2D feature coordinates showing three distinct compact point clusters labeled C1 (bottom-left around x=2, y=2), C2 (top-center around x=5, y=8), and C3 (bottom-right around x=9, y=3).](./assets/diagrams/k-means-and-hierarchical-clustering-picture-1.svg)

## Connections

- **Interactive lesson:** [k-means and hierarchical clusters on Quarry School](https://quarry.school/courses/machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering.md)
- **Next in unit:** [Gaussian mixtures and EM](./gaussian-mixtures-and-em.md)
- **Builds on:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — Standardizing numeric features keeps a high-variance column from dominating the Euclidean distances that assign points to k-means centroids.
- **Builds on:** [Dot products, norms, and angles](../../linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md) — k-means inertia sums squared Euclidean norms ||x_i − μ_k||² between points and their assigned centroids, and each silhouette value (b − a) / max(a, b) compares a point's average Euclidean distance ||x_i − x_j|| to the other points in its own cluster (a) with its average distance to the points of the nearest other cluster (b).
- **Comes back in:** [Gaussian mixtures and EM](../../machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em.md) — GMM responsibilities reduce to k-means' hard nearest-centroid assignment under shared spherical covariance σ² I with fixed positive mixing weights as σ → 0, provided the nearest centroid is unique.
