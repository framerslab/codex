---
id: 21781d2b-d540-5c67-9514-e79059e34902
slug: doubling-time-and-growth-equations
title: Doubling time and growth equations
summary: 'Growth questions often ask when, not how much: when does an amount double, when does it reach
  a target?'
extractiveSummary: 'Growth questions often ask when, not how much: when does an amount double, when does
  it reach a target?'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-equations
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-equations
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Doubling time and growth equations

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic equations on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Growth questions often ask when, not how much: when does an amount double, when does it reach a target? The unknown is then the time in the exponent, and a logarithm brings it down. An amount growing continuously at rate r doubles when e^{rt} = 2, at t = [[ln 2|r]]. One that grows by a percent r credited once a year first reaches double at the first whole year at or past [[ln 2|ln(1 + r)]]. It is like asking how many folds of paper reach a given thickness: the count of folds is the exponent you solve for.

## Core Rule

For a > 0 and a rate r > 0: a · e^{rt} = 2a when t = [[ln 2|r]]. With growth r credited once a year, the balance first reaches or passes 2a at the first whole number of years at or past [[ln 2|ln(1 + r)]]. From a · e^{kt} with k ≠ 0, a target T > 0 is reached at t = [[ln(T/a)|k]]; that time is not negative only when T ≥ a for growth (k > 0) or T ≤ a for decay (k < 0).

## Key Steps

1. Write the growth equation with the target on one side.
2. Divide by the starting amount to isolate the power.
3. Take ln of both sides and solve for the time.
4. For growth credited once a year, take the first whole year at or past the unrounded crossing time, and check that the year before falls short of the target and that year meets or passes it.
5. Check by putting the time back, and say the answer in the story's units.

## Watch Out

Dividing the target by the rate instead of taking a logarithm. e^{0.05t} = 2 does not give t = [[2|0.05]] = 40; 2 is not a power of e you can name, so a logarithm brings the exponent down, ln being the simplest here: t = [[ln 2|0.05]] ≈ 13.86.

## Diagrams

![The graph of y = 1000·e^(0.05x) for x from 0 to 25.](./assets/diagrams/doubling-time-and-growth-equations-picture-1.svg)

## Connections

- **Interactive lesson:** [Doubling time and growth equations on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md)
- **Previous in unit:** [Solve a logarithmic equation](./solve-a-logarithmic-equation.md)
- **Builds on:** [Take a logarithm of both sides](../../college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md) — Taking a logarithm to bring down an unknown exponent
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Using the continuous growth model with base e
- **Builds on:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Using yearly percent growth as the factor 1 + r
- **Comes back in:** [Half-life and doubling time](../../college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time.md) — Finding a doubling time or half-life as ln 2 over the rate
