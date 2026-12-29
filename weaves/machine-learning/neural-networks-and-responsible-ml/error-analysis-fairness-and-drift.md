---
id: 4bd38553-6b29-58c0-a30f-d51706f0c16b
slug: error-analysis-fairness-and-drift
title: Error analysis, drift, and SHAP
summary: An aggregate test score is only one summary of model behavior.
extractiveSummary: An aggregate test score is only one summary of model behavior.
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
  - machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition
  - machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr
  - machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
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

# Error analysis, drift, and SHAP

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Neural networks and responsible ML on [Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An aggregate test score is only one summary of model behavior. Systematic **error analysis** inspects the model's worst validation mistakes and breaks metrics down by **subgroup slices** (region, device, demographic group, rare categories) to locate slice-level error gaps. **Learning curves** plot training and validation scores as training sample size increases, showing how the train-validation gap changes with more rows.

## Core Rule

Before shipping a model, audit subgroup slice metrics, assess probability calibration (for probabilistic models) with reliability curves or the calibration component of the Brier decomposition, inspect feature contributions via held-out permutation importance or SHAP, and set monitoring for input covariate shift and delayed-label performance changes.

## Key Steps

1. Review 30 to 50 highest-loss validation errors manually and categorize root causes (bad labels, missing features, specific slices).
2. For probabilistic models, assess calibration with `CalibrationDisplay` (and overall probabilistic accuracy with `brier_score_loss`); fit `CalibratedClassifierCV` using cross-validation validation folds or a dedicated held-out calibration split so calibration never fits on rows used to train the base estimator.
3. Compute `permutation_importance` on held-out validation data (and SHAP for per-row attributions) to inspect which features drive predictions and flag candidate proxy features for review.
4. Evaluate selection rate, TPR, and FPR separately across sensitive or high-stakes subgroups to surface disparate error rates before launch.
5. Track live feature distributions, missing-value rates, and rolling ground-truth outcomes to monitor covariate shift and concept drift.

## Watch Out

Removing a protected attribute column (such as gender or zip code) from `X` does **not** eliminate group disparities (**fairness through unawareness**): correlated proxy features can still carry information about group membership, and skew in the training data can still cause disparities. Group labels kept separately from model inputs support offline subgroup error audits across slices.

## Diagrams

![A two-series line chart of accuracy (%) against training size from 100 to 1000 rows: Train accuracy eases from 98% down to 91%, while Validation accuracy rises from 66% to 88%, narrowing the gap from 32 to 3 percentage points.](./assets/diagrams/error-analysis-fairness-and-drift-picture-1.svg)

## Connections

- **Interactive lesson:** [Error analysis, drift, and SHAP on Quarry School](https://quarry.school/courses/machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift.md)
- **Previous in unit:** [CNNs and self-attention basics](./cnns-and-self-attention-intuition.md)
- **Builds on:** [Precision, recall, ROC, and PR](../../machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr.md) — Subgroup fairness audits inspect TPR, FPR, and selection rates across slices alongside calibration.
- **Builds on:** [Bias, variance, and Ridge/Lasso](../../machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md) — Learning curves compare training and validation scores as sample size grows, so reading them relies on interpreting the train-validation gap.
- **Builds on:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Subgroup slice breakdowns reveal disparities and base-rate differences that aggregate scores conceal.
