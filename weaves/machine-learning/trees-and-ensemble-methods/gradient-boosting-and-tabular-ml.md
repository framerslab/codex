---
id: 5fd48f86-e661-55dc-87c5-e42f55580f19
slug: gradient-boosting-and-tabular-ml
title: Gradient boosting on tabular data
summary: While Random Forests train deep bootstrap trees in parallel to reduce **variance**, **boosting**
  trains shallow trees **sequentially** to reduce **bias**.
extractiveSummary: While Random Forests train deep bootstrap trees in parallel to reduce **variance**,
  **boosting** trains shallow trees **sequentially** to reduce **bias**.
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
  - machine-learning/trees-and-ensemble-methods/bagging-and-random-forests
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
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

# Gradient boosting on tabular data

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Trees and ensemble methods on [Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

While Random Forests train deep bootstrap trees in parallel to reduce **variance**, **boosting** trains shallow trees **sequentially** to reduce **bias**. Early **AdaBoost** up-weights misclassified rows after every round; **Gradient Boosted Decision Trees (GBDTs)** generalize this idea to any differentiable loss `L(y, F(x))` by fitting each new shallow tree `h_m(x)` to the **negative gradient (pseudo-residuals)** of the current ensemble predictions: `F_m(x) = F_{m−1}(x) + α · h_m(x)`. Under half-squared-error loss `(1/2)(y − F)²`, the negative gradient is the residual `y − F_{m−1}(x)`.

## Core Rule

Common tabular GBDT starting points pair shallow trees (`max_depth` 3 to 6 or bounded `max_leaf_nodes`), a small learning rate (`0.03` to `0.1`), optional L2 leaf regularization, and validation-monitored early stopping, tuning tree count against validation error rather than growing trees indefinitely.

## Key Steps

1. Establish a fast linear or Random Forest benchmark first so you have a reference score for comparing boosting.
2. Start with `HistGradientBoostingClassifier` / `HistGradientBoostingRegressor` (or XGBoost/LightGBM) using `learning_rate=0.05` and `early_stopping=True`.
3. Control per-tree interaction depth via `max_leaf_nodes` (15 to 63) or `max_depth` (3 to 6) and `min_samples_leaf` (20 to 50).
4. Add `l2_regularization` (or, in XGBoost, LightGBM, or `GradientBoostingClassifier`, row subsampling `subsample < 1.0` and feature subsampling) if training loss far outpaces validation.
5. Verify probability calibration and slice errors after early stopping before deploying the tabular model.

## Watch Out

Using the test set to pick the early-stopping round leaks test information into the ensemble's effective capacity (`n_iter_`), producing overly optimistic test scores. Always reserve a dedicated validation split (or inner CV fold) for early stopping, and keep the sealed test split completely outside the training loop.

## Diagrams

![A two-series line chart over boosting rounds 0 to 500: Train error falls steadily from 60 to 4, while Validation error falls from 62 to a minimum of 16 at 200 trees then climbs back to 28 at 500 trees.](./assets/diagrams/gradient-boosting-and-tabular-ml-picture-1.svg)

## Connections

- **Interactive lesson:** [Gradient boosting on tabular data on Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml.md)
- **Previous in unit:** [Bagging and Random Forests](./bagging-and-random-forests.md)
- **Builds on:** [Bagging and Random Forests](../../machine-learning/trees-and-ensemble-methods/bagging-and-random-forests.md) — Gradient boosting contrasts sequential bias reduction against Random Forest parallel variance reduction.
- **Builds on:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Each boosting tree fits the negative loss gradient (proportional to the residuals under squared-error loss), and its contribution is scaled by a shrinkage learning rate.
