---
id: f1c71e6e-c30f-5d90-ad1e-919856f7ee47
slug: understanding-limits-from-graphs-and-tables
title: Limits from graphs and tables
summary: A **finite two-sided limit** is the single finite height a function's outputs approach as its
  inputs move arbitrarily close to a target number a from both sides (one-sided limits and infinite limits
  are defined...
extractiveSummary: A **finite two-sided limit** is the single finite height a function's outputs approach
  as its inputs move arbitrarily close to a target number a from both sides (one-sided limits and infinite
  limits are defined...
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
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem
  - calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem
  - calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Limits from graphs and tables

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Limits and continuity on [Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **finite two-sided limit** is the single finite height a function's outputs approach as its inputs move arbitrarily close to a target number a from both sides (one-sided limits and infinite limits are defined separately). What happens directly at x = a does not change the limit at all. Think of walking from both ends of a hallway toward a closed door: even if the floor tile under the threshold is missing or painted a different color, both walkers head toward the exact same floor height. On a graph, you trace along the curve from left and right; in a table, you watch outputs settle toward a candidate value as x steps closer to a.

## Core Rule

A finite two-sided limit lim_{x → a} f(x) = L (L real) exists if and only if lim_{x → a^{−}} f(x) = L and lim_{x → a^{+}} f(x) = L; the value f(a) need not exist and need not equal L. For infinite limits, matching one-sided limits of +∞ give lim_{x → a} f(x) = +∞, and matching one-sided limits of −∞ give lim_{x → a} f(x) = −∞.

## Key Steps

1. Identify the target input a on the x-axis (not the output y).
2. Trace the graph or inspect table inputs slightly smaller than a to estimate the left-hand behavior toward lim_{x → a^{−}} f(x).
3. Trace the graph or inspect table inputs slightly larger than a to estimate the right-hand behavior toward lim_{x → a^{+}} f(x).
4. Treat a finite table as numerical evidence for an estimate rather than proof; confirm exact limits analytically (by a direct error bound here, or by limit laws and continuity in later lessons).
5. Compare both confirmed one-sided limits: if they match at a finite number L, write L; otherwise report that no finite two-sided limit exists.

## Watch Out

Reading the height of an isolated filled dot at x = a as the limit. If a graph approaches height 5 from both sides of x = 2, and a separate filled dot sits at (2, 9), the limit remains 5 while f(2) = 9.

## Diagrams

![The graph of y = x + 3 for x from −1 to 5.](./assets/diagrams/understanding-limits-from-graphs-and-tables-picture-1.svg)

## Connections

- **Interactive lesson:** [Limits from graphs and tables on Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md)
- **Next in unit:** [Limit laws and the Squeeze Theorem](./computing-limits-algebraically-and-squeeze-theorem.md)
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Reading a hole where a graph approaches a finite height even when the value at x = a is missing.
- **Comes back in:** [Limit laws and the Squeeze Theorem](../../calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md) — Building exact algebraic proofs on top of graphical and numerical limit intuition.
- **Comes back in:** [Continuity and the IVT](../../calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem.md) — Comparing the two-sided limit as x approaches a with the output f(a).
- **Comes back in:** [Infinite limits and asymptotes](../../calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity.md) — Checking left-hand and right-hand behavior near vertical breaks.
