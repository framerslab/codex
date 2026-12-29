---
id: fd78bf53-a5dc-5ae8-ba42-1ccd46261ba5
slug: kmeans-clustering-and-pca
title: k-means clustering, scaling, and PCA
summary: '**Unsupervised learning** discovers structure in unlabeled feature matrices without a target
  column `y`.'
extractiveSummary: '**Unsupervised learning** discovers structure in unlabeled feature matrices without
  a target column `y`.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - modeling-unsupervised-and-ethics
tags:
- computing
- distilled-summary
- modeling-unsupervised-and-ethics
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv
  - python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines
  - python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# k-means clustering, scaling, and PCA

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Modeling, clustering, and data ethics on [Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Unsupervised learning** discovers structure in unlabeled feature matrices without a target column `y`. **k-means** and **hierarchical clustering** partition points into similarity groups based on distance, while **principal component analysis (PCA)** projects high-dimensional numeric features onto orthogonal axes capturing maximum variance for visualization, denoising, and compression.

## Core Rule

Choose feature scaling that reflects how much each feature should influence distances or variance (`StandardScaler` is a common choice when units differ and equalizing feature variances is appropriate); evaluate `k` using silhouette score, elbow curve, and domain interpretability (not inertia alone), and inspect the sum of explained variance ratios of the two plotted components (`pca.explained_variance_ratio_[:2].sum()`) before interpreting a 2D projection.

## Key Steps

1. Scale the feature matrix before clustering: compute `X_sc = StandardScaler().fit_transform(X)` for an exploratory matrix shared by `KMeans`, `silhouette_score`, and `PCA`, or wrap `StandardScaler()` ahead of `KMeans(n_clusters=3, n_init="auto", random_state=42)` inside a scikit-learn `Pipeline`, fit the pipeline on the reference data first (`pipe.fit(X)`), and then obtain the scaled matrix via `pipe[:-1].transform(X)` before scoring cluster separation.
2. Sweep candidate cluster counts (for example, `k = 2..8`): using the scaled feature matrix `X_sc` (from `StandardScaler().fit_transform(X)` or the fitted pipeline's scaler step), fit `km = KMeans(n_clusters=k, n_init="auto", random_state=42).fit(X_sc)`, read `labels = km.labels_`, and record both `km.inertia_` (elbow curve) and `silhouette_score(X_sc, labels)` to gauge cluster separation.
3. Select the chosen cluster count `k_best` from the elbow, silhouette scores, and domain fit (for example, `k_best = 3`), refit `km_final = KMeans(n_clusters=k_best, n_init="auto", random_state=42).fit(X_sc)`, and save the final cluster labels (`df["cluster"] = km_final.labels_`).
4. Fit `PCA(n_components=2)` on `X_sc`, inspect `explained_variance_ratio_` and `components_` loadings, and scatter-plot PC1 vs PC2 colored by those final cluster labels (`km_final.labels_`).
5. Profile each cluster back in original unscaled units using those final cluster labels (`df.groupby("cluster").median()`) to compare feature medians across segments.

## Watch Out

Do not pick `k` by minimizing k-means inertia directly: the minimum achievable inertia cannot increase as `k` grows and reaches `0` by `k = n` (every distinct point becomes its own cluster). Also inspect feature scaling before running PCA or k-means: on mixed units (`revenue_usd` vs `clicks`), raw variance can be dominated by the largest-unit column, and k-means assigns points via straight nearest-centroid Voronoi boundaries so curved ring or moon shapes call for density-based clustering (`DBSCAN`).

## Diagrams

![Illustrative color-coded scatter plot titled Example: standardized PCA clusters showing synthetic clusters C1 near (-2.1, -1.2), C2 near (0.1, 1.9), and C3 near (2.1, -1.2).](./assets/diagrams/kmeans-clustering-and-pca-picture-1.svg)

## Connections

- **Interactive lesson:** [k-means clustering, scaling, and PCA on Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca.md)
- **Previous in unit:** [OLS, k-NN, logistic regression, CV](./regression-classification-and-cv.md)
- **Next in unit:** [Sampling bias, paradox, and ethics](./sampling-bias-simpsons-paradox-and-ethics.md)
- **Builds on:** [Splits, leakage, and pipelines](../../python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md) — Wrapping StandardScaler ahead of KMeans in a Pipeline enforces uniform feature scaling automatically.
- **Builds on:** [Bivariate plots, log scales, jitter](../../python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting.md) — Color-coded 2D scatter plots of PC1 vs PC2 verify whether k-means clusters separate cleanly.
