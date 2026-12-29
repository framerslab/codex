---
id: fe5b6003-5ecf-5270-8284-21d24017287a
slug: decision-trees-impurity-and-pruning
title: Decision trees and pruning
summary: A **decision tree** partitions feature space recursively into axis-aligned rectangles by asking
  binary threshold questions such as `income ≤ 65k` or `tenure > 12`.
extractiveSummary: A **decision tree** partitions feature space recursively into axis-aligned rectangles
  by asking binary threshold questions such as `income ≤ 65k` or `tenure > 12`.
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
  - machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/trees-and-ensemble-methods/bagging-and-random-forests
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Decision trees and pruning

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Trees and ensemble methods on [Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **decision tree** partitions feature space recursively into axis-aligned rectangles by asking binary threshold questions such as `income ≤ 65k` or `tenure > 12`. Unlike linear models, trees capture nonlinear interactions and stay invariant to positive linear feature scaling, so you do not need `StandardScaler` before fitting a tree.

## Core Rule

Tune tree depth, leaf size (`max_depth`, `min_samples_leaf`), or cost-complexity pruning (`ccp_alpha`) via cross-validation to control overfitting; set `min_samples_leaf` to at least 2 when you want to disallow single-row leaves.

## Key Steps

1. Start with `DecisionTreeClassifier` or `DecisionTreeRegressor` using default Gini/MSE criteria without needing numeric rescaling.
2. Compute impurity reduction as `I(parent) − (n_L / n) I(left) − (n_R / n) I(right)` to verify how greedy splits rank candidate thresholds.
3. Sweep `max_depth` (for example 2 through 10) or `min_samples_leaf` in cross-validation and watch train vs validation scores diverge.
4. Inspect `cost_complexity_pruning_path(X_train, y_train)` to select the `ccp_alpha` with best validation accuracy and fewest leaves.
5. Remember that regression trees predict flat leaf averages and cannot extrapolate linear trends outside the training range.

## Watch Out

Because CART chooses splits greedily from top to bottom, slightly perturbing 5% of training rows can change the root split and produce a completely different tree structure. In addition, regression trees output constant step values per leaf, so predicting outside the training feature range repeats the nearest boundary leaf instead of extrapolating a trend.

## Diagrams

![A top-down decision tree flowchart starting at Root (Income <= 60k?): the Yes branch goes to Debt > 40%?, which splits into High risk and Medium risk leaves; the No branch goes directly to a leaf labeled Low risk.](./assets/diagrams/decision-trees-impurity-and-pruning-picture-1.svg)

## Connections

- **Interactive lesson:** [Decision trees and pruning on Quarry School](https://quarry.school/courses/machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning.md)
- **Next in unit:** [Bagging and Random Forests](./bagging-and-random-forests.md)
- **Builds on:** [Bias, variance, and Ridge/Lasso](../../machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md) — Controlling tree depth and pruning alpha manages the bias-variance tradeoff on noisy training sets.
- **Comes back in:** [Bagging and Random Forests](../../machine-learning/trees-and-ensemble-methods/bagging-and-random-forests.md) — Random Forests combine many deep CART decision trees whose individual variance is high.
