---
id: a73e491c-21ca-5e84-9af9-554906955f09
slug: choosing-a-model-for-data
title: Choosing a model for data
summary: Before fitting a formula to data, read its shape.
extractiveSummary: Before fitting a formula to data, read its shape.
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
  - college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e
  - college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies
  - college-algebra/properties-of-logarithms/the-product-rule
  - college-algebra/exponential-and-logarithmic-models/logistic-growth
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Choosing a model for data

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic models on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Before fitting a formula to data, read its shape. Equal steps in x that add the same amount to y point to a **linear** model. Equal steps in x that multiply a positive y by the same factor other than 1 point to an **exponential** model. A y that rises quickly and then more and more slowly, adding the same amount each time x is multiplied by the same factor, points to a **logarithmic** model. A y that rises slowly, then quickly, then levels off at a ceiling points to a **logistic** model. It is like telling birds apart by their song before you look for their names: the pattern comes first.

## Core Rule

Equal x-steps with constant differences: linear. Equal x-steps with positive y and a constant ratio other than 1: exponential. Positive x multiplied by a fixed factor other than 1, with equal nonzero additions in y: logarithmic. Slow, then fast, then leveling off at a ceiling: an S-shape, for which a logistic model is a candidate; a logistic formula that matches the data fits those observations.

## Key Steps

1. For the linear and exponential tests, use x-values in equal steps.
2. Compute differences of consecutive y-values; constant differences fit a linear model.
3. If every y is positive, compute ratios of consecutive y-values; a constant ratio other than 1 fits an exponential model.
4. For the logarithmic test, use positive x-values that multiply by a fixed factor other than 1 and look for equal nonzero additions in y; otherwise look for an S-shape that bends toward a ceiling (logistic).

## Watch Out

Calling every curve that bends exponential. Data of the form y = a · b^{x} have a constant ratio at equal x-steps (a shifted model such as 20 + 70e^{−kt} has constant ratios in y − 20 instead); logarithmic and logistic data bend too, and linear, exponential and logarithmic data can fall as well as rise (a negative slope, exponential decay, a negative coefficient on log x); only the logistic growth model of this unit always rises.

## Connections

- **Interactive lesson:** [Choosing a model for data on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data.md)
- **Previous in unit:** [An exponential model in base e](./an-exponential-model-in-base-e.md)
- **Builds on:** [Linear growth adds, exponential growth multiplies](../../college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md) — Testing for an exponential model by a constant ratio
- **Builds on:** [The product rule](../../college-algebra/properties-of-logarithms/the-product-rule.md) — Seeing a logarithmic model add a fixed amount when x is multiplied by a factor
- **Builds on:** [Logistic growth](../../college-algebra/exponential-and-logarithmic-models/logistic-growth.md) — Recognizing logistic growth that levels off at a ceiling
