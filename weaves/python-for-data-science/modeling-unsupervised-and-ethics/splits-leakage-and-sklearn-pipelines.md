---
id: c7235dc9-1ebd-52a8-9850-a8f73dcf2b3e
slug: splits-leakage-and-sklearn-pipelines
title: Splits, leakage, and pipelines
summary: '**Predictive modeling** evaluates how well a model generalizes to unseen data by splitting observations
  into separate **training**, **validation**, and **test** sets before fitting any feature scaler, imputer,
  or...'
extractiveSummary: '**Predictive modeling** evaluates how well a model generalizes to unseen data by splitting
  observations into separate **training**, **validation**, and **test** sets before fitting any feature
  scaler, imputer, or...'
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
  - python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows
  - python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv
  - python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Splits, leakage, and pipelines

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Modeling, clustering, and data ethics on [Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Predictive modeling** evaluates how well a model generalizes to unseen data by splitting observations into separate **training**, **validation**, and **test** sets before fitting any feature scaler, imputer, or encoder. Wrapping preprocessing and estimation inside a scikit-learn `Pipeline` and `ColumnTransformer` chains steps together so preprocessing transformers fit only on training rows and keep validation and test rows out of preprocessing fits.

## Core Rule

Split train and test sets first (chronologically for time series, stratified for imbalanced classes), fit every imputer, scaler, and encoder on training folds only (a `ColumnTransformer` inside a `Pipeline` is a standard way to bundle those steps), and apply `.transform()` / `.predict()` to validation and test sets.

## Key Steps

1. Audit features for target leakage before splitting: remove any column recorded after the prediction time (such as refund date when predicting purchase).
2. Hold out a final test set once at the start (`train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)` for imbalanced classification, or a chronological split for time series), and reserve a validation split or cross-validation folds inside the remaining development data for hyperparameter tuning so the test set stays untouched until final evaluation.
3. Build separate numeric (`SimpleImputer`, `StandardScaler`) and categorical (`SimpleImputer`, `OneHotEncoder(handle_unknown="ignore")`) sub-pipelines inside a `ColumnTransformer`.
4. Chain the preprocessor and estimator inside `Pipeline([("prep", preprocessor), ("model", estimator)])`.
5. Select hyperparameters on validation folds inside `X_train`, then fit the chosen pipeline on `X_train` with `pipe.fit(X_train, y_train)` to learn scaling and weights on training data only, and evaluate once on the held-out test set with `pipe.score(X_test, y_test)` or task-specific metrics.

## Watch Out

Calling `X_scaled = StandardScaler().fit_transform(X)` or `df["age"].fillna(df["age"].median())` on the entire DataFrame BEFORE `train_test_split` leaks test-set distribution statistics into training. Worse still, encoding categoricals with `pd.get_dummies(df)` before splitting leaks unseen test categories and breaks when future production records omit a category. Always use `OneHotEncoder(handle_unknown="ignore")` inside a `Pipeline`.

## Diagrams

![Flowchart from Raw table to Train/Test split, splitting to Train: fit Pipe (sending learned params to Test: transform) and Test: transform, leading to Test score.](./assets/diagrams/splits-leakage-and-sklearn-pipelines-picture-1.svg)

## Connections

- **Interactive lesson:** [Splits, leakage, and pipelines on Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md)
- **Next in unit:** [OLS, k-NN, logistic regression, CV](./regression-classification-and-cv.md)
- **Builds on:** [Time series, resampling, and rolling](../../python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows.md) — Time-ordered datasets must be split chronologically instead of shuffled to avoid temporal look-ahead leakage.
- **Builds on:** [Missing values, dtypes, and dedup](../../python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md) — Wrapping imputation and encoding inside ColumnTransformer handles missing values and categories without leaking test stats.
- **Comes back in:** [OLS, k-NN, logistic regression, CV](../../python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv.md) — Passing a complete Pipeline into cross_val_score prevents preprocessing leakage across every CV fold.
- **Comes back in:** [k-means clustering, scaling, and PCA](../../python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca.md) — Wrapping StandardScaler ahead of KMeans in a Pipeline enforces uniform feature scaling automatically.
