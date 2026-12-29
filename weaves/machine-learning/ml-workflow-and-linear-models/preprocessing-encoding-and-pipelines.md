---
id: 8edbee90-d013-5bcf-a140-e0dce07a63fc
slug: preprocessing-encoding-and-pipelines
title: Preprocessing and ML pipelines
summary: 'Raw tabular data rarely arrives ready for numerical optimization: numeric columns contain missing
  entries (`NaN`) and wildly different scales, while categorical columns hold strings such as city names
  or plan tiers.'
extractiveSummary: 'Raw tabular data rarely arrives ready for numerical optimization: numeric columns
  contain missing entries (`NaN`) and wildly different scales, while categorical columns hold strings
  such as city names or plan tiers.'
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
  - machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits
  - statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
  - machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv
  - machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors
  - machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering
  - machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Preprocessing and ML pipelines

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → ML workflow and linear models on [Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Raw tabular data rarely arrives ready for numerical optimization: numeric columns contain missing entries (`NaN`) and wildly different scales, while categorical columns hold strings such as city names or plan tiers. **Data preprocessing** converts raw columns into numeric arrays through **imputation** (filling missing values with training medians or most-frequent labels), **categorical encoding**, and **feature scaling**.

## Core Rule

Place imputation, encoding, and scaling steps inside a `Pipeline` (using `ColumnTransformer` when separate column subsets need different transforms) so every preprocessing statistic is estimated strictly on training folds and reused unchanged on validation and test rows.

## Key Steps

1. On the training split or fold, separate numeric columns from categorical columns and inspect missing-value rates before choosing imputation strategies.
2. Use `SimpleImputer(strategy="median")` for skewed numeric columns and add a missing-indicator flag when missingness itself carries signal.
3. Encode nominal categories with `OneHotEncoder(handle_unknown="ignore")` so unseen categories at inference time map to all-zero indicator rows instead of raising runtime errors.
4. Standardize numeric features (`StandardScaler`) for linear models, SVMs, `k`-NN, PCA, and neural networks when columns have different units; tree models do not require monotonic rescaling.
5. Chain preprocessing and modeling inside one `Pipeline` object, fit it on training rows (`pipe.fit(X_train, y_train)`) or inside cross-validation folds, and then score held-out validation or test rows.

## Watch Out

Calling `scaler.fit_transform(X_test)` instead of `scaler.transform(X_test)` re-centers the test batch around its own mean and standard deviation, silently shifting the decision boundary and failing catastrophically on single-row production inference (where standard deviation is zero). Always `fit` on training data only and `transform` everywhere else.

## Diagrams

![A top-down flowchart showing Train columns branching into Numeric (Median impute then StandardScaler) and Categorical (Mode impute then OneHotEncoder), joining inside ColumnTransformer into the Estimator.](./assets/diagrams/preprocessing-encoding-and-pipelines-picture-1.svg)

## Connections

- **Interactive lesson:** [Preprocessing and ML pipelines on Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md)
- **Previous in unit:** [Framing tasks and data splits](./problem-framing-and-data-splits.md)
- **Next in unit:** [Linear regression and descent](./linear-regression-and-gradient-descent.md)
- **Builds on:** [Framing tasks and data splits](../../machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md) — Fitting imputers, encoders, and scalers strictly on training rows enforces the leak-free split discipline.
- **Builds on:** [Uniform, normal models and z-scores](../../statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md) — StandardScaler applies z-score standardization (x - mean) / std so features share zero mean and unit variance.
- **Comes back in:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Standardizing multi-scale numeric inputs prevents stretched MSE contours that force tiny, slow-zigzagging gradient descent steps.
- **Comes back in:** [Bias, variance, and Ridge/Lasso](../../machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md) — StandardScaler must live inside the Pipeline so k-fold cross-validation refits scaling per fold.
- **Comes back in:** [Naive Bayes, k-NN, and SVMs](../../machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors.md) — StandardScaler inside a Pipeline stops large-magnitude features from dominating k-NN and RBF SVM distances.
- **Comes back in:** [k-means and hierarchical clusters](../../machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering.md) — Standardizing numeric features keeps a high-variance column from dominating the Euclidean distances that assign points to k-means centroids.
- **Comes back in:** [PCA, SVD, and embeddings](../../machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction.md) — Centering, optional StandardScaler standardization, and PCA are fitted strictly on training rows inside a Pipeline so test observations do not leak into the learned mean and projection axes.
