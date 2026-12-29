---
id: 1b9c00f6-e7c7-5a78-99d9-22b74f73623c
slug: mle-map-and-regularization-priors
title: MLE, MAP, and Gaussian priors
summary: Loss functions in machine learning are not arbitrary formulas; most arise directly from **Maximum
  Likelihood Estimation (MLE)**.
extractiveSummary: Loss functions in machine learning are not arbitrary formulas; most arise directly
  from **Maximum Likelihood Estimation (MLE)**.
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
  - machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy
  - machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# MLE, MAP, and Gaussian priors

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Probabilistic and linear classifiers on [Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Loss functions in machine learning are not arbitrary formulas; most arise directly from **Maximum Likelihood Estimation (MLE)**. Given independent training examples `{(x_i, y_i)}`, MLE chooses parameters `θ` that maximize the joint likelihood `∏ P(y_i | x_i; θ)`. Taking the logarithm converts products into sums without moving the maximum, so minimizing **negative log-likelihood (NLL)** yields familiar objectives: independent, zero-mean Gaussian noise `y ~ N(w^T x, σ²)` with common fixed variance gives **MSE**, and Bernoulli class labels give **binary cross-entropy**.

## Core Rule

Maximize log-likelihood (minimize negative log-likelihood) to avoid numerical underflow, and add a log-prior term for MAP estimation whenever small samples or correlated features require shrinkage.

## Key Steps

1. Write the conditional probability model `P(y_i | x_i; θ)` matching your target type (Gaussian for real values, Bernoulli for binary labels, Categorical for multiclass).
2. Take the negative log over all i.i.d. rows to convert the likelihood product into a numerically stable sum.
3. Add `−log P(θ)` for MAP estimation (Gaussian prior for smooth L2 shrinkage, Laplace prior for sparse L1 weights, Beta prior for Bernoulli rates).
4. Differentiate with respect to `θ`, set the derivative to zero when closed form exists, or minimize with gradient descent.
5. Verify how the MAP estimate interpolates between the prior mode at `n = 0` and the MLE estimate as `n` grows large.

## Watch Out

Multiplying raw probabilities `∏ P(y_i | x_i)` across thousands of rows immediately underflows 64-bit floats to `0.0` (since `0.5^1100 == 0.0` in IEEE-754). Always work in log-space (`∑ log P(y_i | x_i)`), and remember that MAP returns a single point estimate (the posterior mode) rather than full Bayesian posterior uncertainty.

## Diagrams

![A three-column table comparing estimators: MLE uses no prior and no penalty (matching MAP under a constant prior over the same parameter space); Ridge MAP (highlighted) uses a Gaussian prior with L2 w^2 penalty; Lasso MAP uses a Laplace prior with L1 |w| penalty.](./assets/diagrams/mle-map-and-regularization-priors-picture-1.svg)

## Connections

- **Interactive lesson:** [MLE, MAP, and Gaussian priors on Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md)
- **Next in unit:** [Logistic regression and softmax](./logistic-regression-and-cross-entropy.md)
- **Builds on:** [Bias, variance, and Ridge/Lasso](../../machine-learning/ml-workflow-and-linear-models/bias-variance-regularization-and-cv.md) — Gaussian and Laplace weight priors in MAP estimation reproduce L2 Ridge and L1 Lasso penalties directly.
- **Builds on:** [Conditional probability and Bayes](../../statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md) — MAP estimation applies Bayes' rule to combine data likelihood with a prior over model parameters.
- **Comes back in:** [Logistic regression and softmax](../../machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy.md) — Binary cross-entropy arises directly from Bernoulli maximum likelihood estimation.
- **Comes back in:** [Gaussian mixtures and EM](../../machine-learning/unsupervised-learning-and-embeddings/gaussian-mixtures-and-em.md) — GMMs are fit by maximum likelihood: with latent cluster labels the observed-data log-likelihood has no closed-form maximizer, so EM optimizes it iteratively.
