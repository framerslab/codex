---
id: 4f08a389-28c0-5446-939a-aebf91900773
slug: growth-and-decay-by-a-percent
title: Growth and decay by a percent
summary: 'A fixed percent change at each step is a fixed multiplier: growing by r multiplies by 1 + r,
  and shrinking by r, with 0 < r < 1, multiplies by 1 − r.'
extractiveSummary: 'A fixed percent change at each step is a fixed multiplier: growing by r multiplies
  by 1 + r, and shrinking by r, with 0 < r < 1, multiplies by 1 − r.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-functions
tags:
- college-algebra
- exponential-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-functions/find-the-equation-from-two-points
  - college-algebra/exponential-functions/compound-interest
  - college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations
  - college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models
  - college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Growth and decay by a percent

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/growth-and-decay-by-a-percent/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/growth-and-decay-by-a-percent.md).

## The Idea

A fixed percent change at each step is a fixed multiplier: growing by r multiplies by 1 + r, and shrinking by r, with 0 < r < 1, multiplies by 1 − r.

## The Rule

- Growth: f(t) = a(1 + r)^{t}, with r > 0 as a decimal.
- Decay: f(t) = a(1 − r)^{t}, with 0 < r < 1.
- Here a is the positive starting amount, and the growth rate r is the percent as a decimal.

## How It Works

1. Write the percent as a decimal: 3% = 0.03.
2. Find the factor: 1 + r for growth, 1 − r for decay.
3. Write f(t) = a · (factor)^{t}, with a the starting amount and t the number of steps of the stated rate.
4. Put in t, and work out the power before multiplying.

## Worked Example

**Question:** A town has 12,000 people and grows 3% a year. Write a model and estimate the population after 10 years.

1. r = 0.03, so b = 1.03.
2. P(t) = 12,000 · 1.03^{t}
3. 1.03^{10} ≈ 1.343916, so P(10) ≈ 16,127.

**Answer:** P(t) = 12,000 · 1.03^{t}; about 16,127 people after 10 years.

## Watch Out

Using the percent itself as the factor. 3% growth multiplies by 1.03, not 0.03 or 3. A 15% loss multiplies by 0.85, the part kept, not 0.15.

## Quick Check

**Check:** A car loses 20% of its value each year. What is the yearly factor?

- 0.8
- 0.2
- 1.2
- 20

**Answer:** 0.8

**Why:** It keeps 100% − 20% = 80% each year, so the factor is 0.8.

## Spoken Summary

A savings account pays three percent a year, so each year the balance becomes one hundred three percent of itself: one point zero three times it. A car that loses fifteen percent a year keeps eighty-five percent: zero point eight five times. So a percent change at every step is a multiply at every step. For a town of twelve thousand growing three percent a year, the model is twelve thousand times one point zero three to the t. After ten years that is about sixteen thousand one hundred twenty-seven people.

## Diagrams

![A table of the inputs year and the outputs balance ($): 0 gives 100, 1 gives 110, 2 gives 121 and 3 gives 133.10.](./assets/diagrams/growth-and-decay-by-a-percent-picture-1.svg)

## Connections

- **Interactive lesson:** [Growth and decay by a percent on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/growth-and-decay-by-a-percent/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/growth-and-decay-by-a-percent.md)
- **Previous in unit:** [The exponential function f(x) = a · b^{x}](./the-exponential-function-f-x-a-b-x.md)
- **Next in unit:** [Find the equation from two points](./find-the-equation-from-two-points.md)
- **Builds on:** [Linear growth adds, exponential growth multiplies](../../college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md) — Treating a repeated percent change as repeated multiplication
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Writing the model with a starting amount and a growth factor
- **Comes back in:** [Compound interest](../../college-algebra/exponential-functions/compound-interest.md) — Multiplying the balance by 1 plus the rate at each payment
- **Comes back in:** [Doubling time and growth equations](../../college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md) — Using yearly percent growth as the factor 1 + r
- **Comes back in:** [Inequalities from models](../../college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models.md) — Modeling a balance that grows by a percent a year as repeated multiplication by 1 + rate
- **Comes back in:** [An exponential model in base e](../../college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e.md) — Turning a yearly percent growth rate into the factor b = 1 + r
