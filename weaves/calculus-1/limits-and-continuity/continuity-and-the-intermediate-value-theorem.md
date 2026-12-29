---
id: 09c107c9-d7b8-571c-b641-13ba8475b294
slug: continuity-and-the-intermediate-value-theorem
title: Continuity and the IVT
summary: 'A **continuous function** is continuous at every point c of its domain: whenever nearby domain
  inputs approach c, the outputs approach f(c).'
extractiveSummary: 'A **continuous function** is continuous at every point c of its domain: whenever nearby
  domain inputs approach c, the outputs approach f(c).'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - limits-and-continuity
tags:
- calculus-1
- distilled-summary
- limits-and-continuity
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables
  - calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity
  - calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Continuity and the IVT

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Limits and continuity on [Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **continuous function** is continuous at every point c of its domain: whenever nearby domain inputs approach c, the outputs approach f(c). On any interval lying inside the domain, its graph has no holes, no jumps, and no vertical breaks (so [[1|x]] is continuous on its domain (−∞, 0) ∪ (0, ∞) even though x = 0 lies outside its domain). Like a thermometer whose reading rises smoothly from 50°F to 75°F and must pass 68°F along the way, the **Intermediate Value Theorem (IVT)** guarantees that a function continuous on a closed interval [a, b] hits every height between f(a) and f(b) at least once.

## Core Rule

f is continuous at an interior point x = c if and only if f(c) is defined, lim_{x → c} f(x) exists as a finite number, and lim_{x → c} f(x) = f(c). On a non-degenerate closed interval [a, b] with a < b, f is continuous if it is continuous at every interior point c ∈ (a, b), right-continuous at a (lim_{x → a^{+}} f(x) = f(a)), and left-continuous at b (lim_{x → b^{−}} f(x) = f(b)); on a singleton interval [a, a], every real-valued function is trivially continuous. Intermediate Value Theorem: if a < b, f is continuous on [a, b], and N lies strictly between f(a) and f(b), then there exists at least one c ∈ (a, b) such that f(c) = N (allowing N to equal f(a) or f(b) ensures c ∈ [a, b]).

## Key Steps

1. At an interior point c, check all three conditions: f(c) is defined, lim_{x → c} f(x) exists and is finite, and the two values are equal.
2. On a closed interval [a, b], verify interior continuity on (a, b) and one-sided continuity at the two endpoints.
3. To apply the IVT on [a, b], state why f is continuous on [a, b], compute f(a) and f(b), and verify the target N lies strictly between f(a) and f(b).

## Watch Out

Applying the IVT across a break in the domain. For f(x) = [[1|x]] (whose domain inside [−1, 1] is [−1, 0) ∪ (0, 1], since it is undefined at 0), f(−1) = −1 and f(1) = 1 have opposite signs, yet f(x) never equals 0 because its numerator is 1 (never 0) at every x ≠ 0. This does not contradict the IVT because f fails the theorem's requirement to be defined and continuous throughout all of [−1, 1].

## Diagrams

![The graph of y = x³ − 3 for x from −1 to 3.](./assets/diagrams/continuity-and-the-intermediate-value-theorem-picture-1.svg)

## Connections

- **Interactive lesson:** [Continuity and the IVT on Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem.md)
- **Previous in unit:** [Limit laws and the Squeeze Theorem](./computing-limits-algebraically-and-squeeze-theorem.md)
- **Next in unit:** [Infinite limits and asymptotes](./infinite-limits-and-limits-at-infinity.md)
- **Builds on:** [Limits from graphs and tables](../../calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md) — Comparing the two-sided limit as x approaches a with the output f(a).
- **Builds on:** [Limit laws and the Squeeze Theorem](../../calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md) — Evaluating limits algebraically to verify the three-part continuity checklist.
- **Comes back in:** [Extrema, MVT, and concavity](../../calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity.md) — Checking continuity on [a, b] as a hypothesis for the Extreme Value and Mean Value Theorems.
