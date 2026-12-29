---
id: a9e1ff09-667e-574d-a73b-0b6ce3ba5ac7
slug: mean-median-iqr-and-standard-deviation
title: Mean, median, IQR and standard deviation
summary: Measures of center tell you where a data set sits, while measures of spread tell you how tightly
  observations cluster around that center.
extractiveSummary: Measures of center tell you where a data set sits, while measures of spread tell you
  how tightly observations cluster around that center.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - exploring-data-and-study-design
tags:
- distilled-summary
- exploring-data-and-study-design
- mathematics
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
  - statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Mean, median, IQR and standard deviation

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Exploring data and study design on [Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Measures of center tell you where a data set sits, while measures of spread tell you how tightly observations cluster around that center. The **mean** balances every value by its distance and pairs with the **standard deviation**, while the **median** marks the halfway rank and pairs with the **interquartile range** (IQR). Picture five equal weights placed at the observed values along a wooden seesaw: sliding the rightmost weight much farther to the right pulls the balance point (the mean) to the right, while the middle weight in sorted order (the median) stays put.

## Core Rule

Sample mean: x̄ = [[Σ_{i = 1}^{n} x_{i}|n]]. For n ≥ 2, sample variance is s² = [[Σ_{i = 1}^{n} (x_{i} − x̄)²|n − 1]] and sample standard deviation is s = √{s²} (for n = 1, the denominator n − 1 is 0 so s² and s are undefined). Pair mean with s for roughly symmetric distributions without outliers; pair median with IQR for skewed distributions or data with outliers.

## Key Steps

1. Check both distribution shape and outliers first to pick the right pair: mean and s for roughly symmetric data without strong outliers, or median and IQR for skewed data or data with outliers.
2. Compute the sample mean x̄ by summing all n observations and dividing by n.
3. Subtract x̄ from each observation to list the deviations x_{i} − x̄, and verify that they sum to 0.
4. Square every deviation, sum the squared deviations, and divide by n − 1 to obtain the sample variance s².
5. Take the nonnegative square root of s² to report the sample standard deviation s in the original measurement units (s = 0 when all observations match).

## Watch Out

Dividing by n instead of n − 1 when computing sample variance s², or forgetting to take the square root at the end and reporting squared units as the standard deviation.

## Diagrams

![For the courier times {18, 22, 24, 24, 32} with mean 24, signed deviations balance at zero: (−6) + (−2) + 0 + 0 + 8 = 0.](./assets/diagrams/mean-median-iqr-and-standard-deviation-picture-1.svg)

## Connections

- **Interactive lesson:** [Mean, median, IQR and standard deviation on Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation.md)
- **Previous in unit:** [Distributions, histograms and box plots](./distributions-histograms-and-box-plots.md)
- **Next in unit:** [Two-way tables and Simpson's Paradox](./two-way-tables-and-simpsons-paradox.md)
- **Builds on:** [Distributions, histograms and box plots](../../statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots.md) — Checking distribution shape with a histogram or box plot before pairing mean/s or median/IQR.
- **Comes back in:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Seeing how larger subgroup counts weight a combined rate toward the bigger group in Simpson's Paradox.
- **Comes back in:** [Uniform, normal models and z-scores](../../statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md) — Using mean and standard deviation as the center and spread parameters that define a normal curve.
