---
id: 78382162-1f0c-52fd-9d45-48102d9babad
slug: naive-bayes-knn-and-support-vectors
title: Naive Bayes, k-NN, and SVMs
summary: Three classic classifiers illustrate starkly different modeling philosophies.
extractiveSummary: Three classic classifiers illustrate starkly different modeling philosophies.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - probabilistic-and-linear-classifiers
tags:
- computing
- distilled-summary
- machine-learning
- probabilistic-and-linear-classifiers
- quarry-school
relationships:
  prerequisites: &id001
  - machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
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

# Naive Bayes, k-NN, and SVMs

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Probabilistic and linear classifiers on [Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Three classic classifiers illustrate starkly different modeling philosophies. **Naive Bayes** is a **generative** classifier: it models each class's prior `P(y)` and feature distribution `P(x | y)` assuming features are conditionally independent given `y`, then applies Bayes' rule. Adding **Laplace smoothing** (`+1` pseudocount) gives a positive likelihood to any in-vocabulary word absent from a class's training data instead of zeroing the product, making Multinomial Naive Bayes a fast text baseline even with tens of thousands of vocabulary terms.

## Core Rule

Use Laplace-smoothed Naive Bayes for high-dimensional sparse text baselines, standardize features before k-NN or SVM when differing scales would distort distances or regularization, and for an RBF SVM tune `C` (margin softness) and `γ` (RBF width) on a log grid via cross-validation.

## Key Steps

1. Apply `MultinomialNB(alpha=1.0)` over word counts or TF-IDF features to establish a fast generative text benchmark.
2. Place `StandardScaler` ahead of `KNeighborsClassifier` and `SVC` in a `Pipeline` so large-range features do not distort Euclidean distances or RBF kernels.
3. Select `k` for k-NN by odd values in cross-validation, checking that very small `k` does not memorize label noise.
4. Interpret linear SVM margins geometrically: `w` is perpendicular to the boundary and the full street width equals `2 / ||w||`.
5. Switch from `LinearSVC` to `SVC(kernel="rbf")` only when linear boundaries underfit and sample count is moderate (under ~50,000 rows).

## Watch Out

Setting RBF kernel parameter `γ` too high in `SVC(kernel="rbf")` shrinks each support vector's influence to a tiny bubble around itself, hitting 100% training accuracy while classifying every nearby test point into the majority class. Similarly, forgetting `StandardScaler` before k-NN or RBF SVM lets one high-magnitude feature completely dominate Euclidean distances.

## Diagrams

![A coordinate plane showing weight vector w from (0,0) to (4,4) perpendicular to the dashed separating line through the origin, support vector x+ at (6,2) on the parallel dashed margin line, and its orthogonal projection onto w at (4,4) with angle θ between w and x+.](./assets/diagrams/naive-bayes-knn-and-support-vectors-picture-1.svg)

## Connections

- **Interactive lesson:** [Naive Bayes, k-NN, and SVMs on Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors.md)
- **Previous in unit:** [Precision, recall, ROC, and PR](./classification-metrics-roc-and-pr.md)
- **Builds on:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — StandardScaler inside a Pipeline stops large-magnitude features from dominating k-NN and RBF SVM distances.
- **Builds on:** [Dot products, norms, and angles](../../linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md) — Linear SVM margins equal 2 / ||w|| and rely directly on vector norms and inner products.
- **Builds on:** [Conditional probability and Bayes](../../statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md) — Naive Bayes models class priors and conditional feature likelihoods before applying Bayes' rule.
