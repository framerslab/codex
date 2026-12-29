---
id: 0ff5b055-adf5-5a83-a173-8ed6cef32262
slug: bagging-and-random-forests
title: Bagging and Random Forests
summary: A single deep decision tree has low bias and high variance.
extractiveSummary: A single deep decision tree has low bias and high variance.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - trees-and-ensemble-methods
tags:
- computing
- distilled-summary
- machine-learning
- quarry-school
- trees-and-ensemble-methods
relationships:
  prerequisites: &id001
  - machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Bagging and Random Forests

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Trees and ensemble methods on [Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/bagging-and-random-forests/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/bagging-and-random-forests.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A single deep decision tree has low bias and high variance. **Bootstrap aggregating (bagging)** addresses that variance by drawing `B` **bootstrap samples**, each sampling `n` rows with replacement from the training set, fitting a deep tree on every sample, and averaging predictions (for regression) or averaging class probabilities (for classification). Because each bootstrap draw omits `(1 − 1/n)^n ≈ 36.8%` of rows, those omitted rows provide an **out-of-bag (OOB)** validation estimate for each tree.

## Core Rule

Configure Random Forests with split-time feature subsampling (such as `max_features="sqrt"` for classification) and `oob_score=True`; use OOB error to assess whether adding trees (starting around 200 trees as a baseline) meaningfully changes performance, noting that the OOB curve can fluctuate.

## Key Steps

1. Fit `RandomForestClassifier(n_estimators=300, max_features="sqrt", oob_score=True, random_state=42)` as a nonlinear tabular baseline.
2. Compare `oob_score_` alongside cross-validation to inspect out-of-bag and fold-level validation scores.
3. Tune `max_features` and `min_samples_leaf` if trees stay too correlated or if memory and latency budgets require smaller forests.
4. Inspect permutation feature importance on held-out validation data instead of relying on default impurity-based importances alone.
5. Increase `n_estimators` until OOB error stabilizes within your compute budget; beyond that point, additional trees increase inference latency with diminishing change in the ensemble average.

## Watch Out

Default Gini-based `feature_importances_` (mean decrease in impurity) in Random Forests is systematically biased toward high-cardinality continuous features and random numeric IDs because they offer more candidate split thresholds on the training set. Always confirm feature importance with **permutation importance** measured on a held-out validation fold.

## Diagrams

![A left-to-right flowchart showing Training data splitting into three parallel Bootstrap + feature-subset branches (Tree 1, Tree 2, Tree B), whose predictions merge into an Average / Vote ensemble output.](./assets/diagrams/bagging-and-random-forests-picture-1.svg)

## Connections

- **Interactive lesson:** [Bagging and Random Forests on Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/bagging-and-random-forests/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/bagging-and-random-forests.md)
- **Previous in unit:** [Decision trees and pruning](./decision-trees-impurity-and-pruning.md)
- **Next in unit:** [Gradient boosting on tabular data](./gradient-boosting-and-tabular-ml.md)
- **Builds on:** [Decision trees and pruning](../../machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning.md) — Random Forests combine many deep CART decision trees whose individual variance is high.
- **Comes back in:** [Gradient boosting on tabular data](../../machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml.md) — Gradient boosting contrasts sequential bias reduction against Random Forest parallel variance reduction.
