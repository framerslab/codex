---
id: f0c4b820-1723-5a26-9b91-b8b7a78a1689
slug: bias-variance-regularization-and-cv
title: Bias, variance, and Ridge/Lasso
summary: 'Expected squared error on an unseen point splits into three terms: `E[(y − f_hat(x))²] = Bias²
  + Variance + Irreducible Noise`.'
extractiveSummary: 'Expected squared error on an unseen point splits into three terms: `E[(y − f_hat(x))²]
  = Bias² + Variance + Irreducible Noise`.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - ml-workflow-and-linear-models
tags:
- computing
- distilled-summary
- machine-learning
- ml-workflow-and-linear-models
- quarry-school
relationships:
  prerequisites: &id001
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors
  - machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning
  - machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Bias, variance, and Ridge/Lasso

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → ML workflow and linear models on [Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Expected squared error on an unseen point splits into three terms: `E[(y − f_hat(x))²] = Bias² + Variance + Irreducible Noise`. An overly simple model has **high bias (underfitting)**: both training and validation error stay high relative to the task baseline because it cannot represent the true pattern. An overly complex model has **high variance (overfitting)**: training error drops near zero while validation error rises because the fit tracks sample-specific noise.

## Core Rule

Standardize features before Ridge or Lasso, keep the intercept unpenalized, tune `λ` on a log scale inside k-fold cross-validation wrapping the entire preprocessing pipeline, and pick the simplest model near the validation minimum.

## Key Steps

1. Compare training error against validation error first: both high signals bias (underfitting), whereas low train and high validation signals variance (overfitting).
2. Choose Ridge (`L2`) when many correlated features each carry small signal, or Lasso (`L1`) / Elastic Net when you want sparse zeroed weights.
3. Place `StandardScaler` inside a `Pipeline` ahead of `Ridge` or `Lasso` so cross-validation refits scaling inside every fold.
4. Search regularization strength `α` (named `alpha` in scikit-learn) across orders of magnitude such as `[0.01, 0.1, 1, 10, 100]` using 5-fold CV.
5. Refit the winning hyperparameter on the combined training set and check generalization once on the sealed test split.

## Watch Out

Applying Ridge or Lasso to unstandardized features silently penalizes small-unit columns far less than large-unit columns: changing a feature from meters to millimeters scales its weight by 1,000 and its squared penalty by 1,000,000. Always standardize features inside each cross-validation fold before penalizing weights.

## Diagrams

![A two-series line chart showing Train error dropping monotonically from 42 to 3 as polynomial degree grows from 1 to 6, while Validation error forms a U-curve falling from 45 to a minimum of 14 at degree 3 then rising to 38 at degree 6.](./assets/diagrams/bias-variance-regularization-and-cv-picture-1.svg)

## Connections

- **Interactive lesson:** [Bias, variance, and Ridge/Lasso on Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md)
- **Previous in unit:** [Linear regression and descent](./linear-regression-and-gradient-descent.md)
- **Builds on:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Ridge and Lasso add weight-norm penalties to linear regression's squared-error (sum-of-squares) objective, and Ridge's normal equations (X^T X + λ I) w = X^T y extend the least-squares normal equations (X^T X) w = X^T y.
- **Builds on:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — StandardScaler must live inside the Pipeline so k-fold cross-validation refits scaling per fold.
- **Comes back in:** [MLE, MAP, and Gaussian priors](../../machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md) — Gaussian and Laplace weight priors in MAP estimation reproduce L2 Ridge and L1 Lasso penalties directly.
- **Comes back in:** [Decision trees and pruning](../../machine-learning/trees-and-ensemble-methods/decision-trees-impurity-and-pruning.md) — Controlling tree depth and pruning alpha manages the bias-variance tradeoff on noisy training sets.
- **Comes back in:** [Error analysis, drift, and SHAP](../../machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift.md) — Learning curves compare training and validation scores as sample size grows, so reading them relies on interpreting the train-validation gap.
