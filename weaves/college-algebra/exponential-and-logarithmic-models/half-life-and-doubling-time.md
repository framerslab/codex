---
id: df823688-71bb-5bc0-81aa-7101830c7f69
slug: half-life-and-doubling-time
title: Half-life and doubling time
summary: An amount that changes exponentially takes the same time to double, or to halve, wherever you
  start.
extractiveSummary: An amount that changes exponentially takes the same time to double, or to halve, wherever
  you start.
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
  - college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies
  - college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Half-life and doubling time

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic models on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An amount that changes exponentially takes the same time to double, or to halve, wherever you start. That time is its **doubling time** when it grows and its **half-life** when it decays. A sample with a half-life of 3 hours goes 80 g, 40 g, 20 g, 10 g at 0, 3, 6 and 9 hours. Written as a formula, A(t) = A₀ · ([[1|2]])^{t/h}, where A₀ is the starting amount, h the half-life and t the time in the same unit as h. It is like a ball that bounces back to half its height on every bounce: after n bounces it is at ([[1|2]])ⁿ of its starting height, so the count of bounces says what fraction is left, the way the count of half-lives does.

## Core Rule

Decay with half-life h: A(t) = A₀ · ([[1|2]])^{t/h}. Growth with doubling time d: A(t) = A₀ · 2^{t/d}. For A(t) = A₀e^{kt} with A₀ > 0 and k ≠ 0: the doubling time (k > 0) or half-life (k < 0) is ln 2 ÷ |k|.

## Key Steps

1. Name the starting amount, the half-life or doubling time, and the time asked about; give the two times in the same unit.
2. Count how many half-lives or doubling times fit: [[t|h]] or [[t|d]].
3. Multiply the start by ([[1|2]]) or 2 to that power.
4. To find a time or a half-life, take a logarithm of both sides and solve for the unknown exponent.

## Watch Out

Multiplying the time by [[1|2]] instead of raising [[1|2]] to a power. After 2.5 half-lives the amount is the start times ([[1|2]])^{2.5} ≈ 0.18, not the start times 2.5 · [[1|2]] = 1.25.

## Diagrams

![A table of the inputs half-lives and the outputs fraction left: 0 gives 1, 1 gives 1/2, 2 gives 1/4, 3 gives 1/8 and 4 gives 1/16.](./assets/diagrams/half-life-and-doubling-time-picture-1.svg)

## Connections

- **Interactive lesson:** [Half-life and doubling time on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time.md)
- **Next in unit:** [Newton's Law of Cooling](./newton-s-law-of-cooling.md)
- **Builds on:** [Linear growth adds, exponential growth multiplies](../../college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md) — Multiplying by the same factor over equal intervals
- **Builds on:** [Doubling time and growth equations](../../college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md) — Finding a doubling time or half-life as ln 2 over the rate
- **Builds on:** [Take a logarithm of both sides](../../college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md) — Solving for an unknown exponent with a logarithm
