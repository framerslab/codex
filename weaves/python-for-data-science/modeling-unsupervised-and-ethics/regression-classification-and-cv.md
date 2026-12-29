---
id: 8fbd5e3d-2323-534a-a27e-01646b1e6511
slug: regression-classification-and-cv
title: OLS, k-NN, logistic regression, CV
summary: 'Core supervised models are evaluated with **k-fold cross-validation (`cross_val_score`)** to
  compare candidate complexities: **ordinary least squares (OLS / Ridge)** predicts continuous targets,
  **k-nearest neighbors...'
extractiveSummary: 'Core supervised models are evaluated with **k-fold cross-validation (`cross_val_score`)**
  to compare candidate complexities: **ordinary least squares (OLS / Ridge)** predicts continuous targets,
  **k-nearest neighbors...'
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
  - python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines
  - python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca
  - python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# OLS, k-NN, logistic regression, CV

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Modeling, clustering, and data ethics on [Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Core supervised models are evaluated with **k-fold cross-validation (`cross_val_score`)** to compare candidate complexities: **ordinary least squares (OLS / Ridge)** predicts continuous targets, **k-nearest neighbors (k-NN)** predicts by local distance, and **logistic regression** estimates class probabilities. Choose evaluation metrics matched to the task (RMSE or MAE for regression; precision, recall, F1, PR-AUC, or ROC-AUC for imbalanced classification) and choose feature scaling suited to the distance metric or L2 regularization penalty (`StandardScaler` is a common default when feature scales differ, because unscaled features receive unequal L2 penalties and larger-unit columns can dominate Euclidean distance).

## Core Rule

Compare candidate models against a dummy baseline using k-fold cross-validation over the full `Pipeline`, choose a feature scale suited to the distance metric or regularization penalty (`StandardScaler` is a common default when numeric feature scales differ), and pick metrics (RMSE/MAE or precision/recall/PR-AUC/ROC-AUC) that match class balance and error costs.

## Key Steps

1. Choose a cross-validation splitter first (`KFold` for regression, or `StratifiedKFold` for imbalanced classification) so every model is judged on the exact same folds.
2. Define a trivial baseline (`DummyRegressor` predicting training mean or `DummyClassifier` predicting majority class) alongside candidate models that wrap a suitable scaler (commonly `StandardScaler` when numeric units differ) ahead of `KNeighborsClassifier`, `Ridge`, or `LogisticRegression` inside a `Pipeline` so distance calculations and L2 penalties reflect the chosen feature scale.
3. Evaluate the `Dummy` baseline and each candidate pipeline on the same CV folds via `cross_val_score(est, X_train, y_train, cv=splitter, scoring=...)` (for example, `"neg_root_mean_squared_error"` for regression or `"f1"` for imbalanced classification), and tune candidate hyperparameters (`n_neighbors`, `alpha`, `C`) with `GridSearchCV` on those folds.
4. To inspect detailed classification metrics beyond fold summary scores, generate validation class predictions and probabilities either by fitting the pipeline on a training split and calling `pipe.predict(X_val)` and `pipe.predict_proba(X_val)` or via `cross_val_predict` with `method="predict"` and `method="predict_proba"` across `StratifiedKFold` partitions.
5. On those validation predictions and probabilities, inspect `classification_report` (precision, recall, F1) and `roc_auc_score` alongside cross-validation scores, especially for imbalanced classification.

## Watch Out

Evaluating an imbalanced classifier (such as 1% defect detection) with accuracy alone gives a deceptive 99% score to a model that predicts 'no defect' for every item. Likewise, running `KNeighborsClassifier(n_neighbors=1)` on training data yields 100% training accuracy while memorizing noise, and omitting feature scaling lets a salary column (0 to 200,000) outweigh an age column (18 to 80) in raw Euclidean distance.

## Diagrams

![Illustrative two-series line plot titled Example: bias-variance error curve over synthetic Model complexity 1 to 6: Train RMSE is 18, 10, 5, 4, 3, 2 while CV RMSE is 19, 11, 6, 9, 15, 22.](./assets/diagrams/regression-classification-and-cv-picture-1.svg)

## Connections

- **Interactive lesson:** [OLS, k-NN, logistic regression, CV on Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv.md)
- **Previous in unit:** [Splits, leakage, and pipelines](./splits-leakage-and-sklearn-pipelines.md)
- **Next in unit:** [k-means clustering, scaling, and PCA](./kmeans-clustering-and-pca.md)
- **Builds on:** [Splits, leakage, and pipelines](../../python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md) — Passing a complete Pipeline into cross_val_score prevents preprocessing leakage across every CV fold.
- **Builds on:** [Bivariate plots, log scales, jitter](../../python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting.md) — Residual scatter plots check linear regression assumptions alongside cross-validated error.
- **Comes back in:** [Sampling bias, paradox, and ethics](../../python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md) — Auditing false positive and false negative rates across subgroups guards against disparate model harm.
