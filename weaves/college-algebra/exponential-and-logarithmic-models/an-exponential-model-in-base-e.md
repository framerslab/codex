---
id: 3379c695-eb35-5b12-96b0-5b4511f07ffb
slug: an-exponential-model-in-base-e
title: An exponential model in base e
summary: 'Any exponential model a · b^{t} with b > 0 and b ≠ 1 can be written with base e: a · b^{t} =
  a · e^{kt} with k = ln b, because b = e^{ln b}.'
extractiveSummary: 'Any exponential model a · b^{t} with b > 0 and b ≠ 1 can be written with base e: a
  · b^{t} = a · e^{kt} with k = ln b, because b = e^{ln b}.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-models
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-models
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-models/logistic-growth
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data
  - calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# An exponential model in base e

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic models on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Any exponential model a · b^{t} with b > 0 and b ≠ 1 can be written with base e: a · b^{t} = a · e^{kt} with k = ln b, because b = e^{ln b}. The number k is the **continuous rate**: for a > 0, positive for growth (b > 1) and negative for decay (0 < b < 1). It is like giving one price in two currencies: the amount is the same, only the way it is written changes. Base e is the form calculus and science use, and the one that gives doubling times and half-lives as ln 2 ÷ |k|.

## Core Rule

For a > 0 and b > 0 with b ≠ 1: a · b^{t} = a · e^{kt} with k = ln b; going back, b = e^{k}. k > 0 is growth and k < 0 is decay.

## Key Steps

1. Find the factor b in a · b^{t}.
2. Compute k = ln b, keeping the full calculator value.
3. Write a · e^{kt}, rounding k only at the end.
4. To go back, compute b = e^{k}.

## Watch Out

Taking k equal to the percent rate. A growth of 8% per year has b = 1.08 and k = ln 1.08 ≈ 0.0770; writing 250e^{0.08t} grows faster, about 8.33% a year.

## Diagrams

![A table of the inputs b and the outputs k = ln b: 0.5 gives −0.6931, 0.85 gives −0.1625, 1.08 gives 0.077, 2 gives 0.6931 and 3 gives 1.0986.](./assets/diagrams/an-exponential-model-in-base-e-picture-1.svg)

## Connections

- **Interactive lesson:** [An exponential model in base e on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e.md)
- **Previous in unit:** [Logistic growth](./logistic-growth.md)
- **Next in unit:** [Choosing a model for data](./choosing-a-model-for-data.md)
- **Builds on:** [Common and natural logarithms](../../college-algebra/logarithmic-functions/common-and-natural-logarithms.md) — Using e raised to ln b to give back b
- **Builds on:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Turning a yearly percent growth rate into the factor b = 1 + r
- **Comes back in:** [Slope fields and separable ODEs](../../calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations.md) — Solving exponential growth and half-life decay models in base e.
