---
id: 4b436a0f-4895-557d-ae2d-b69f0a92a6fd
slug: conditional-probability-and-bayes-theorem
title: Conditional probability and Bayes
summary: '**Conditional probability** P(A | B) measures the chance of A after you already know B happened,
  shrinking the universe of possibilities down to B alone.'
extractiveSummary: '**Conditional probability** P(A | B) measures the chance of A after you already know
  B happened, shrinking the universe of possibilities down to B alone.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - probability-and-random-variables
tags:
- distilled-summary
- mathematics
- probability-and-random-variables
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
  - statistics/probability-and-random-variables/probability-rules-and-independence
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/probability-and-random-variables/random-variables-binomial-and-poisson
  - statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors
  - machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors
  - machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Conditional probability and Bayes

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Probability and random variables on [Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Conditional probability** P(A | B) measures the chance of A after you already know B happened, shrinking the universe of possibilities down to B alone. **Bayes' Theorem** reverses the direction of conditioning: combining a test's detection rate with the fault's prevalence (base rate) and false-positive rate tells you how likely a real fault is given an alert. Think of a hypothetical smoke alarm that rings on 90% of real fires and false-alarms on 5% of all non-fire days: whenever the daily fire base rate is below [[1|19]] (about 5.26%), false alarms outnumber alarms triggered by real fires.

## Core Rule

For P(B) > 0: P(A | B) = [[P(A ∩ B)|P(B)]]. For P(A) > 0: P(A ∩ B) = P(A) · P(B | A). **Bayes' Theorem** (for P(B) > 0, P(A) > 0, and P(A^{c}) > 0): P(A | B) = [[P(B &#124; A) · P(A)|P(B &#124; A) · P(A) + P(B &#124; A^{c}) · P(A^{c})]].

## Key Steps

1. Write out the given probabilities clearly with vertical bars: separate the prior P(A) from the likelihood P(B | A) and false-alarm rate P(B | A^{c}).
2. Draw a two-stage probability tree (or imagine 1,000 cases): first branch by the hidden state A vs A^{c}, then branch by the observed evidence B vs B^{c}.
3. Multiply along each path to find the joint probabilities P(A ∩ B) and P(A^{c} ∩ B).
4. Add all paths ending in the observed evidence B to obtain the total probability P(B).
5. Divide the target path P(A ∩ B) by the total evidence probability P(B) to get the posterior P(A | B).

## Watch Out

Two distinct mistakes often distort conditional probability: transposing the conditional (swapping P(A | B) with P(B | A); the prosecutor's fallacy is a well-known example that confuses P(evidence | innocent) with P(innocent | evidence), or P(evidence | guilty) with P(guilty | evidence)) and base-rate neglect (ignoring how common an event is in the population). A 90% detection rate P(+ | F) = 0.90 is not the same as P(F | +): with fault prevalence p, detection rate s, and false-positive rate f, false alerts outnumber true alerts exactly when (1 − p)f > ps. When p is small enough relative to f (for example, p = 0.005, s = 0.90, and f = 0.05), false alerts outnumber true alerts and pull P(F | +) well below 90%.

## Diagrams

![Values compared in marked rows](./assets/diagrams/conditional-probability-and-bayes-theorem-picture-1.svg)

## Connections

- **Interactive lesson:** [Conditional probability and Bayes on Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md)
- **Previous in unit:** [Probability rules and independence](./probability-rules-and-independence.md)
- **Next in unit:** [Random variables, binomial and Poisson](./random-variables-binomial-and-poisson.md)
- **Builds on:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Restricting the denominator to a single row or column to compute a conditional probability.
- **Builds on:** [Probability rules and independence](../../statistics/probability-and-random-variables/probability-rules-and-independence.md) — Multiplying P(A) by P(B | A) for dependent stages instead of assuming independence.
- **Comes back in:** [Hypothesis tests, p-values and errors](../../statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md) — Distinguishing P(data | H0) from P(H0 | data) so p-values are not inverted into posterior probabilities.
- **Comes back in:** [MLE, MAP, and Gaussian priors](../../machine-learning/probabilistic-and-linear-classifiers/mle-map-and-regularization-priors.md) — MAP estimation applies Bayes' rule to combine data likelihood with a prior over model parameters.
- **Comes back in:** [Naive Bayes, k-NN, and SVMs](../../machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors.md) — Naive Bayes models class priors and conditional feature likelihoods before applying Bayes' rule.
