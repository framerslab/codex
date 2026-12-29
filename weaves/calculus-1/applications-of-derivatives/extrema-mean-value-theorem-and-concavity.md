---
id: e6317368-7a35-589f-a5ab-8c1d738f521f
slug: extrema-mean-value-theorem-and-concavity
title: Extrema, MVT, and concavity
summary: 'Picture a smooth drive over rolling hills: on any stretch, you match your average rate of climb
  at least once, the road''s grade tells whether you are rising or falling, and how that grade shifts
  tells whether the road...'
extractiveSummary: 'Picture a smooth drive over rolling hills: on any stretch, you match your average
  rate of climb at least once, the road''s grade tells whether you are rising or falling, and how that
  grade shifts tells whether the road...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - applications-of-derivatives
tags:
- applications-of-derivatives
- calculus-1
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  - calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/applications-of-derivatives/applied-optimization-problems
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Extrema, MVT, and concavity

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Applications of derivatives on [Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a smooth drive over rolling hills: on any stretch, you match your average rate of climb at least once, the road's grade tells whether you are rising or falling, and how that grade shifts tells whether the road cups upward through a dip or arches downward over a crest. Knowing every grade and bend fixes the full shape of the route, while one starting elevation sets how high above sea level the road sits.

## Core Rule

Extreme Value Theorem and Fermat's theorem: continuity on [a, b] (a < b) ensures that f attains an absolute max and an absolute min on [a, b], while Fermat's theorem shows that any interior extremum where f is differentiable must satisfy f'(c) = 0, restricting absolute extrema to the endpoints or interior critical numbers (where f'(c) = 0 or f'(c) does not exist). Mean Value Theorem: if a < b and f is continuous on [a, b] and differentiable on (a, b), there exists c in (a, b) with f'(c) = [[f(b) − f(a)|b − a]]. First Derivative Test: if f is continuous at a critical number c and f' is positive on an adjoining interval to the left of c and negative on an adjoining interval to the right, f(c) is a local max; if f' is negative to the left and positive to the right, f(c) is a local min. Second Derivative Test: if f'(c) = 0 and f''(c) > 0, then f(c) is a local min; if f'(c) = 0 and f''(c) < 0, then f(c) is a local max.

## Key Steps

1. Find the domain of f, compute f'(x), and list all critical numbers (interior points c of the domain where f'(c) = 0 or f'(c) is undefined); check any included domain endpoints separately as boundary candidates.
2. Build a sign chart for f'(x) using all critical numbers and domain breaks as partition points. On each open subinterval where f' is continuous and nonzero, test one sample point to determine whether f is increasing (f' > 0) or decreasing (f' < 0); before classifying a sign change across a critical number c as a local extremum, confirm that f is continuous at c.
3. Compute f''(x) and mark every point where f''(x) = 0 or is undefined along with domain breaks. Test one sample point on each open subinterval where f'' is continuous and nonzero to identify concave up (f'' > 0) or concave down (f'' < 0); an inflection point occurs where f is continuous and concavity changes sign across the point.
4. For absolute extrema of a function continuous on a closed interval [a, b], first verify continuity on [a, b], then evaluate f at every critical number inside (a, b) and at both endpoints a and b.
5. To apply the Mean Value Theorem on [a, b], first verify that f is continuous on [a, b] and differentiable on (a, b), compute the secant slope [[f(b) − f(a)|b − a]], and solve f'(c) = [[f(b) − f(a)|b − a]] for c in the open interval (a, b).

## Watch Out

Concluding that f''(c) = 0 automatically produces an inflection point, or that f'(c) = 0 automatically produces a local extremum. For y = x³, f'(0) = 0 yet the graph climbs straight through (0, 0); for y = x⁴, f''(0) = 0 yet the graph stays concave up on both sides.

## Diagrams

![The graph of y = (x − 1)³ + 2 for x from −1 to 3.](./assets/diagrams/extrema-mean-value-theorem-and-concavity-picture-1.svg)

## Connections

- **Interactive lesson:** [Extrema, MVT, and concavity on Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity.md)
- **Previous in unit:** [Linearization, Newton, and L'Hopital](./linear-approximation-newtons-method-and-lhopital.md)
- **Next in unit:** [Applied optimization problems](./applied-optimization-problems.md)
- **Builds on:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Computing first and second derivatives to locate critical numbers and inflection points.
- **Builds on:** [Continuity and the IVT](../../calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem.md) — Checking continuity on [a, b] as a hypothesis for the Extreme Value and Mean Value Theorems.
- **Comes back in:** [Applied optimization problems](../../calculus-1/applications-of-derivatives/applied-optimization-problems.md) — Applying closed-interval tests and derivative tests to prove global optimality.
