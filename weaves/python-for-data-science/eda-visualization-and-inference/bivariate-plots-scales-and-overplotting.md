---
id: 84a43298-1850-528f-b9d6-89b8dd30b932
slug: bivariate-plots-scales-and-overplotting
title: Bivariate plots, log scales, jitter
summary: '**Bivariate EDA** visualizes relationships between two variables to inspect linear trends, curvature,
  clusters, heteroscedasticity, and outliers that summary correlation alone misses.'
extractiveSummary: '**Bivariate EDA** visualizes relationships between two variables to inspect linear
  trends, curvature, clusters, heteroscedasticity, and outliers that summary correlation alone misses.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - eda-visualization-and-inference
tags:
- computing
- distilled-summary
- eda-visualization-and-inference
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals
  - python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv
  - python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Bivariate plots, log scales, jitter

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → EDA, visualization, and resampling on [Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Bivariate EDA** visualizes relationships between two variables to inspect linear trends, curvature, clusters, heteroscedasticity, and outliers that summary correlation alone misses. Using scatter plots, **logarithmic scales**, **alpha transparency**, **jitter**, **hexbin/2D density plots**, and **small-multiple facets** displays density, scale spans, and subgroup differences across orders of magnitude or large row counts.

## Core Rule

Always plot two-variable data before interpreting Pearson `r`, use log scales for positive quantities spanning orders of magnitude, and address overplotting with `alpha`, jitter (for discrete values), 2D hexbin/heatmaps, or faceted small multiples.

## Key Steps

1. Start with `sns.scatterplot(data=df, x=..., y=..., hue=..., alpha=0.4)` and check both linear Pearson `df.corr(method="pearson")` and rank-based Spearman `df.corr(method="spearman")`.
2. Apply `ax.set_xscale("log")` or `ax.set_yscale("log")` when strictly positive data spans multiple orders of magnitude (keeping zeros excluded or handled explicitly).
3. Add small horizontal jitter (`sns.stripplot(..., jitter=True)`) when plotting discrete integers so identical points separate visually.
4. Switch to 2D density binning such as `ax.hexbin(x, y, gridsize=30)` or `sns.histplot(data=df, x=..., y=..., bins=30)` (example bin settings) when large row counts overplot.
5. Split crowded multi-category plots into aligned small multiples using `sns.relplot(..., col="region", col_wrap=3)` with shared axes.

## Watch Out

On Matplotlib's default log scale (`nonpositive='clip'`), zeros and negative values are clipped to a tiny positive input value before taking the logarithm (as a tiny positive input like `0.001` maps to a negative log coordinate `log10(0.001) = -3`), producing a far-below-range negative log coordinate outside the visible axis range rather than plotting at true zero; zero markers fall outside the visible plot and line segments connected to them can extend toward the plot edge. Check `(s <= 0).sum()` before calling `set_xscale("log")` (use `symlog` or document filtered zeros explicitly). Also distinguish correlation from causation: two variables can move together due to a shared confounder.

## Diagrams

![Illustrative layered scatter and line chart titled Example: study hours vs exam score: 8 synthetic points climb from (1, 52) to (8, 93) plotted alongside their ordinary least-squares straight line from (1, 53.75) to (8, 93.75).](./assets/diagrams/bivariate-plots-scales-and-overplotting-picture-1.svg)

## Connections

- **Interactive lesson:** [Bivariate plots, log scales, jitter on Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting.md)
- **Previous in unit:** [Univariate EDA and distributions](./univariate-eda-and-distributions.md)
- **Next in unit:** [Monte Carlo and bootstrap intervals](./monte-carlo-and-bootstrap-intervals.md)
- **Builds on:** [Univariate EDA and distributions](../../python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md) — Bivariate scatter and residual plots extend univariate visual checks before summarizing with a single statistic.
- **Comes back in:** [OLS, k-NN, logistic regression, CV](../../python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv.md) — Residual scatter plots check linear regression assumptions alongside cross-validated error.
- **Comes back in:** [k-means clustering, scaling, and PCA](../../python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca.md) — Color-coded 2D scatter plots of PC1 vs PC2 verify whether k-means clusters separate cleanly.
