---
id: 19f5b046-71cc-5c65-a466-c56e49ffc720
slug: logistic-regression-and-cross-entropy
title: Logistic regression and softmax
summary: Despite its name, **logistic regression** is the foundational linear model for **classification**.
extractiveSummary: Despite its name, **logistic regression** is the foundational linear model for **classification**.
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
  - machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr
  - machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Logistic regression and softmax

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Probabilistic and linear classifiers on [Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Despite its name, **logistic regression** is the foundational linear model for **classification**. For binary labels `y ∈ {0, 1}`, it computes a linear score (**logit**) `z = w^T x + b` and maps `z` into a valid probability `p = σ(z) = 1 / (1 + e^(−z))` via the **sigmoid** function. Notice that `log(p / (1 − p)) = w^T x + b`, meaning logistic regression models the **log-odds** linearly and places a linear decision hyperplane at `w^T x + b = 0` (`p = 0.5`).

## Core Rule

Train binary classifiers with sigmoid plus binary cross-entropy and multiclass classifiers with numerically stabilized softmax (`z − max(z)`) plus categorical cross-entropy. Adding a positive L2 penalty (controlled via inverse regularization strength `C = 1 / λ` in scikit-learn) is one way to keep weights finite on separable data.

## Key Steps

1. Standardize numeric features inside a `Pipeline` before fitting `LogisticRegression` so L2 regularization acts evenly on every coefficient.
2. Compute probabilities via `p = 1 / (1 + np.exp(-z))` for binary tasks or `softmax(z - z.max())` for multiclass tasks to prevent `exp` overflow.
3. Evaluate predicted probabilities with log-loss (`cross-entropy`) alongside discrete class metrics so overconfident errors are penalized.
4. Tune inverse regularization strength `C = 1 / λ` on a log grid (`0.01` to `100`) using stratified cross-validation.
5. Choose the decision threshold `t` from validation costs rather than assuming `p ≥ 0.5` is optimal for imbalanced classes.

## Watch Out

If a dataset is strictly linearly separable, scaling a separating vector in unregularized logistic regression drives `||w|| → ∞` as training cross-entropy approaches zero, since no finite vector attains that infimum. Adding a positive L2 penalty (enabled by default in scikit-learn via `C`) or another weight constraint bounds the weights; remember that **larger** `C` means **weaker** regularization (`C = 1 / λ`).

## Diagrams

![A piecewise-linear line chart through rounded integer samples of Sigmoid probability (%) from 0% at logit -6 (approximately 0.25%) through 12% at -2, 50% at 0, 88% at 2, to 100% at logit 6 (approximately 99.75%).](./assets/diagrams/logistic-regression-and-cross-entropy-picture-1.svg)

## Connections

- **Interactive lesson:** [Logistic regression and softmax on Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy.md)
- **Previous in unit:** [MLE, MAP, and Gaussian priors](./mle-map-and-regularization-priors.md)
- **Next in unit:** [Precision, recall, ROC, and PR](./classification-metrics-roc-and-pr.md)
- **Builds on:** [MLE, MAP, and Gaussian priors](../../machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md) — Binary cross-entropy arises directly from Bernoulli maximum likelihood estimation.
- **Comes back in:** [Precision, recall, ROC, and PR](../../machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr.md) — Predicted positive-class probabilities from a binary logistic classifier are converted to hard alerts via tunable thresholds rather than a fixed 0.5 cutoff.
- **Comes back in:** [MLPs and nonlinear activations](../../machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md) — Neural classifiers generalize linear logits by stacking nonlinear hidden layers ahead of sigmoid or softmax outputs.
