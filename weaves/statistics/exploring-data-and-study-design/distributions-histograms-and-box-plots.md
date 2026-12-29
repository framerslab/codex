---
id: b2b48029-cc2a-5a6a-a9a0-17ebca40a371
slug: distributions-histograms-and-box-plots
title: Distributions, histograms and box plots
summary: 'Picture sorting a month of daily delivery counts onto a shelf of equal-width, side-by-side buckets:
  the tallest stack marks the most common bucket (the modal interval for those bucket edges), a long trail
  of sparse...'
extractiveSummary: 'Picture sorting a month of daily delivery counts onto a shelf of equal-width, side-by-side
  buckets: the tallest stack marks the most common bucket (the modal interval for those bucket edges),
  a long trail of sparse...'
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
  prerequisites: &id001 []
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Distributions, histograms and box plots

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Exploring data and study design on [Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture sorting a month of daily delivery counts onto a shelf of equal-width, side-by-side buckets: the tallest stack marks the most common bucket (the modal interval for those bucket edges), a long trail of sparse buckets stretching to the right suggests right skew, and a lone card sitting far past the rest stands out as an outlier. A **distribution** tells you every value a variable (either a numeric quantitative measurement or a group-label categorical trait) takes and how often those values occur. A **histogram** draws touching bars over adjacent numeric bins to reveal peaks, gaps, and **skewness**, while a **box plot** summarizes the ordered data by its quartiles and flags **outliers** outside the 1.5·IQR fences defined in the rule below.

## Core Rule

Describe any quantitative distribution by shape, center, spread, and unusual features. The **five-number summary** is (min, Q_{1}, median, Q_{3}, max) with IQR = Q_{3} − Q_{1}; an observation is a suspected **outlier** if x < Q_{1} − 1.5·IQR or x > Q_{3} + 1.5·IQR.

## Key Steps

1. Choose contiguous bins that cover every observation (for example, half-open intervals [0, 10), [10, 20), [20, 30) where the final upper endpoint exceeds the maximum, or explicitly include the maximum in the last bin), tally the count or relative frequency in each bin, and draw touching bars. With equal bin widths, bar heights match those bin counts or relative frequencies; with unequal bin widths, set each bar height to frequency density = [[bin count|bin width]] (so bar area = height × width recovers the bin count).
2. Inspect the histogram's shape: note the number of peaks (modes) and whether the distribution is asymmetric (skewed); a longer tail stretching right is a common visual cue for right-skewness and a longer tail stretching left for left-skewness, though unequal frequencies on the two sides can also create skewness even when the two tail extents match.
3. To build a modified box plot, sort all n values and find the median. For n ≥ 2, split the data into a lower half and an upper half (for odd n, exclude the overall median itself before forming the two halves), then take Q_{1} as the median of the lower half and Q_{3} as the median of the upper half; for a single observation (n = 1), Q_{1}, the median, and Q_{3} all equal that value.
4. Compute IQR = Q_{3} − Q_{1} and both fences: lower fence = Q_{1} − 1.5·IQR and upper fence = Q_{3} + 1.5·IQR.
5. Draw the box from Q_{1} to Q_{3} with a line across it at the median, extend the whiskers to the smallest and largest observations at or between the fences (an observation equal to either fence is not an outlier and is eligible to be a whisker endpoint), and plot any values strictly beyond the fences individually as outliers.

## Watch Out

Confusing the direction of skew: a distribution is right-skewed when its thin tail stretches right, NOT when the tall peak sits on the right. Also, in the modified box plot taught here, never draw a whisker all the way out to a flagged outlier (unlike a min-max box plot, whose whiskers extend to the observed minimum and maximum).

## Diagrams

![Modified Box Plot of Daily Deliveries](./assets/diagrams/distributions-histograms-and-box-plots-picture-1.svg)

## Connections

- **Interactive lesson:** [Distributions, histograms and box plots on Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/distributions-histograms-and-box-plots.md)
- **Next in unit:** [Mean, median, IQR and standard deviation](./mean-median-iqr-and-standard-deviation.md)
- **Comes back in:** [Mean, median, IQR and standard deviation](../../statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation.md) — Checking distribution shape with a histogram or box plot before pairing mean/s or median/IQR.
