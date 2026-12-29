---
id: bafe2d77-fcca-5715-bbda-5625bdc1a7c1
slug: classification-metrics-roc-and-pr
title: Precision, recall, ROC, and PR
summary: 'Raw **accuracy** fails catastrophically on imbalanced datasets: if only 1% of card charges are
  fraudulent, predicting "not fraud" every time achieves 99% accuracy while catching zero fraud.'
extractiveSummary: 'Raw **accuracy** fails catastrophically on imbalanced datasets: if only 1% of card
  charges are fraudulent, predicting "not fraud" every time achieves 99% accuracy while catching zero
  fraud.'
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
  - machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors
  - machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Precision, recall, ROC, and PR

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Probabilistic and linear classifiers on [Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Raw **accuracy** fails catastrophically on imbalanced datasets: if only 1% of card charges are fraudulent, predicting "not fraud" every time achieves 99% accuracy while catching zero fraud. Evaluating a classifier starts with its **confusion matrix**, which counts **True Positives (TP)**, **False Positives (FP)**, **False Negatives (FN)**, and **True Negatives (TN)** at a chosen probability threshold `t`.

## Core Rule

Inspect the confusion matrix, precision, recall, and PR-AUC alongside ROC-AUC whenever classes are imbalanced, and select the deployment threshold on validation data using real false-positive and false-negative costs.

## Key Steps

1. Check class prevalence first; if the minority class is under 10%, treat accuracy as misleading by itself.
2. Compute predicted probabilities with `predict_proba(X_val)[:, 1]` rather than jumping straight to default `0.5` hard labels.
3. Inspect `roc_auc_score` for overall ranking and `average_precision_score` (PR-AUC) when rare-class false positives are expensive.
4. Sweep candidate thresholds on validation predictions to find the operating point meeting your recall floor or alert-volume budget.
5. Lock that chosen threshold and evaluate its confusion matrix once on the sealed test set.

## Watch Out

Reporting a `0.98` ROC-AUC on a 0.1%-positive fraud problem can hide a broken classifier: if `FP = 1000` out of `100,000` negatives, FPR is only `1%` so ROC looks nearly vertical, yet precision can sit below `5%` because false alarms outnumber true fraud 20-to-1. Always inspect PR-AUC and precision at your target recall on rare-event tasks.

## Diagrams

![A two-series ROC line chart plotting True Positive Rate (%) against False Positive Rate (%): Classifier rises from (0,0) through (10,72) and (20,86) to (100,100), above the Random diagonal from (0,0) to (100,100).](./assets/diagrams/classification-metrics-roc-and-pr-picture-1.svg)

## Connections

- **Interactive lesson:** [Precision, recall, ROC, and PR on Quarry School](https://quarry.school/courses/machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/probabilistic-and-linear-classifiers/classification-metrics-roc-and-pr.md)
- **Previous in unit:** [Logistic regression and softmax](./logistic-regression-and-cross-entropy.md)
- **Next in unit:** [Naive Bayes, k-NN, and SVMs](./naive-bayes-knn-and-support-vectors.md)
- **Builds on:** [Logistic regression and softmax](../../machine-learning/probabilistic-and-linear-classifiers/logistic-regression-and-cross-entropy.md) — Predicted positive-class probabilities from a binary logistic classifier are converted to hard alerts via tunable thresholds rather than a fixed 0.5 cutoff.
- **Comes back in:** [Error analysis, drift, and SHAP](../../machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift.md) — Subgroup fairness audits inspect TPR, FPR, and selection rates across slices alongside calibration.
