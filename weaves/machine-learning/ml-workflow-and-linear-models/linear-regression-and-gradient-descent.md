---
id: c41e8f44-2615-5c56-b33d-3cac4287a717
slug: linear-regression-and-gradient-descent
title: Linear regression and descent
summary: '**Linear regression** predicts a continuous target as an affine combination of features: `y_hat
  = X w + b`, where each weight `w_j` measures how much the prediction changes per unit increase in feature
  `j`.'
extractiveSummary: '**Linear regression** predicts a continuous target as an affine combination of features:
  `y_hat = X w + b`, where each weight `w_j` measures how much the prediction changes per unit increase
  in feature `j`.'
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
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  - linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression
  - statistics/regression-and-anova/residuals-r-squared-and-regression-inference
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv
  - machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml
  - machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Linear regression and descent

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → ML workflow and linear models on [Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Linear regression** predicts a continuous target as an affine combination of features: `y_hat = X w + b`, where each weight `w_j` measures how much the prediction changes per unit increase in feature `j`. Training chooses `w` and `b` to minimize a **loss function**: **Mean Squared Error (MSE)** penalizes large residuals quadratically (`(1/n) ∑ (y_hat − y)²`), **RMSE** returns MSE to the target's units, **MAE** applies a linear absolute penalty, **Huber loss** behaves quadratically near zero and linearly in the tails, and **R²** reports the fraction of target variance explained.

## Core Rule

Match the regression loss to error sensitivity (MSE/RMSE for squared error, MAE or Huber for linear tail penalties on large residuals), standardize multi-scale numeric features before gradient descent, and inspect residual plots alongside R².

## Key Steps

1. Fit a simple baseline (predicting the training mean) first so RMSE and R² have a clear reference point.
2. Compute the closed-form least-squares fit with `np.linalg.lstsq` or `LinearRegression` when `X` fits comfortably in memory.
3. For iterative optimization, derive MSE gradients `grad_w = (2/n) X^T (X w + b − y)` and `grad_b = (2/n) ∑ (X w + b − y)`.
4. Tune learning rate `α` on a logarithmic grid (`1e-4` to `1e-1`) while watching loss drop smoothly without oscillation.
5. Plot residuals (`y − y_hat`) against `y_hat` to verify roughly flat scatter around zero with no curved pattern.

## Watch Out

Running gradient descent on unscaled features, such as square footage in thousands beside bedroom count from 1 to 5, stretches the MSE contours into a narrow ravine, requiring a tiny learning rate that zigzags slowly. Standardize multi-scale numeric inputs before gradient descent, and inspect residual plots because a high R² alone does not rule out a curved relationship.

## Diagrams

![A line chart of MSE loss over training epochs 0 to 5 for three learning rates: well-tuned α drops from 100 to 4, tiny α moves from 100 to 68, and oversized α climbs from 100 to 165.](./assets/diagrams/linear-regression-and-gradient-descent-picture-1.svg)

## Connections

- **Interactive lesson:** [Linear regression and descent on Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md)
- **Previous in unit:** [Preprocessing and ML pipelines](./preprocessing-encoding-and-pipelines.md)
- **Next in unit:** [Bias, variance, and Ridge/Lasso](./bias-variance-regularization-and-cv.md)
- **Builds on:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — Standardizing multi-scale numeric inputs prevents stretched MSE contours that force tiny, slow-zigzagging gradient descent steps.
- **Builds on:** [Least squares and normal equations](../../linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md) — Exact least-squares linear regression solves the normal equations (X^T X) w = X^T y directly or via QR factorization.
- **Builds on:** [Residuals, R² and regression inference](../../statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md) — Residual plots diagnose nonlinearity, outliers, and non-constant spread, while R-squared measures variance explained (and a high R-squared alone does not rule out a curved fit).
- **Comes back in:** [Bias, variance, and Ridge/Lasso](../../machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md) — Ridge and Lasso add weight-norm penalties to linear regression's squared-error (sum-of-squares) objective, and Ridge's normal equations (X^T X + λ I) w = X^T y extend the least-squares normal equations (X^T X) w = X^T y.
- **Comes back in:** [Gradient boosting on tabular data](../../machine-learning/trees-and-ensemble-methods/gradient-boosting-and-tabular-ml.md) — Each boosting tree fits the negative loss gradient (proportional to the residuals under squared-error loss), and its contribution is scaled by a shrinkage learning rate.
- **Comes back in:** [Adam, dropout, and normalization](../../machine-learning/neural-networks-and-responsible-ml/training-deep-nets-adam-and-norm.md) — Momentum and Adam improve upon plain mini-batch SGD when layers exhibit uneven curvatures.
