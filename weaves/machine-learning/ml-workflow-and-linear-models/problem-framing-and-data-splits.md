---
id: 2518c1e0-b99d-5038-a137-905f9fa6bf06
slug: problem-framing-and-data-splits
title: Framing tasks and data splits
summary: Machine learning learns a mapping from input **features** `X` to predictions or structure from
  data rather than hand-coded rules.
extractiveSummary: Machine learning learns a mapping from input **features** `X` to predictions or structure
  from data rather than hand-coded rules.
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
  - statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
  - machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Framing tasks and data splits

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → ML workflow and linear models on [Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Machine learning learns a mapping from input **features** `X` to predictions or structure from data rather than hand-coded rules. Every applied project begins by choosing the learning paradigm: **supervised learning** fits labeled pairs `(x, y)` for regression (continuous targets) or classification (discrete classes), **unsupervised learning** finds clusters or compact representations from unlabeled `X`, and **reinforcement learning** learns a policy through sequential actions and scalar rewards.

## Core Rule

Split into disjoint train, validation, and test sets before fitting preprocessing or computing statistics that inform the model, use class labels to stratify discrete targets when appropriate, split chronologically on time series, and keep the test set untouched until model selection finishes.

## Key Steps

1. Classify the problem as regression, classification, unsupervised structure discovery, or sequential decision-making before choosing an algorithm.
2. Audit every candidate input feature to confirm it is genuinely available at inference time and is not derived from the future target.
3. Set a fixed random seed and partition the dataset into disjoint training, validation, and sealed test splits (or reserve a sealed test split and use k-fold cross-validation on the remaining rows), using stratified splitting for classification or time cutoffs for chronological logs.
4. Fit preprocessing, feature transformations, and model parameters on the training split, and use validation scores (or cross-validation folds) to compare candidate features and models without fitting transforms on validation rows.
5. Evaluate the chosen frozen model on the sealed test set once after model selection finishes and report that test score alongside the baseline.

## Watch Out

Randomly shuffling a time-ordered dataset (such as daily demand or fraud events) lets tomorrow's rows leak into today's training set, making metrics look artificially strong while failing live. Similarly, grouping multiple records from the same customer across train and test leaks entity identity; use `GroupShuffleSplit` or chronological cutoffs whenever rows are not independent.

## Diagrams

![A left-to-right flowchart showing Raw data splitting into Train 70%, Val 15%, and Test 15%; Train 70% feeds Fit model, Fit model and Val 15% feed Val score into Tune params and back to Fit model, and Fit model and Test 15% both feed Final check.](./assets/diagrams/problem-framing-and-data-splits-picture-1.svg)

## Connections

- **Interactive lesson:** [Framing tasks and data splits on Quarry School](https://quarry.school/courses/machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md)
- **Next in unit:** [Preprocessing and ML pipelines](./preprocessing-encoding-and-pipelines.md)
- **Builds on:** [Sampling bias and experimental design](../../statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md) — Stratified splitting is stratified sampling with each class as a stratum: every split takes a random share of each class, so all splits keep the same class proportion.
- **Builds on:** [Draw repeatable random numbers](../../programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md) — Setting a fixed random seed makes train, validation, and test splits reproducible across runs.
- **Comes back in:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — Fitting imputers, encoders, and scalers strictly on training rows enforces the leak-free split discipline.
- **Comes back in:** [MDPs and the Bellman equation](../../machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations.md) — Reinforcement learning extends problem framing from static labeled pairs to sequential actions and rewards.
