---
id: 049132a5-86a1-5ae4-a63e-d0a4909f1ed4
slug: applied-optimization-problems
title: Applied optimization problems
summary: 'Stretch a fixed length of fence into a rectangle: making the yard wider forces it to be shorter,
  creating a tradeoff between gaining area in one direction and losing area in the other until the two
  effects balance at...'
extractiveSummary: 'Stretch a fixed length of fence into a rectangle: making the yard wider forces it
  to be shorter, creating a tradeoff between gaining area in one direction and losing area in the other
  until the two effects balance at...'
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
  - calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Applied optimization problems

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Applications of derivatives on [Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/applied-optimization-problems/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/applied-optimization-problems.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Stretch a fixed length of fence into a rectangle: making the yard wider forces it to be shorter, creating a tradeoff between gaining area in one direction and losing area in the other until the two effects balance at the largest possible area. Applied optimization uses derivatives to solve this kind of tradeoff under real-world limits, such as maximizing fenced area, maximizing box volume, or minimizing material cost. In the class of problems taught in this lesson, an **objective function** (what you want to maximize or minimize) is paired with an equality constraint (such as fixed fencing or volume) that eliminates one variable and reduces the problem to finding a global extremum of a one-variable function on its feasible domain.

## Core Rule

Optimization method: (1) write the objective Q, (2) write the constraint linking variables, (3) reduce Q to one variable on its feasible domain, (4) find all critical numbers of Q (interior points of the feasible domain where Q' is 0 or undefined), (5) verify global optimality across the feasible domain: on a closed interval [a, b] where Q is continuous, compare Q at all interior critical numbers and both endpoints; on a single open or half-open interval where Q is continuous, confirm a unique global minimum using either the global sign pattern (Q'(x) < 0 to the left of c and Q'(x) > 0 to the right of c) or Q'(c) = 0 with Q''(x) > 0 throughout the interior (with reversed signs for a unique global maximum), because a derivative test at a single point c alone classifies only a local extremum.

## Key Steps

1. Draw a diagram and assign letters to every variable measurement.
2. Write the objective formula to maximize or minimize and the constraint equation that restricts which variable combinations are feasible (such as a fixed budget, perimeter, or volume, or a curve equation like y = √{x}).
3. Solve the constraint for one variable and substitute into the objective so only one independent variable remains.
4. State the physical domain (lengths and areas must stay nonnegative).
5. Differentiate Q(x), solve Q'(x) = 0 for stationary points in the feasible domain, separately list any feasible interior inputs where Q'(x) does not exist, verify the global maximum or minimum, and answer the exact question asked with units.

## Watch Out

Differentiating the constraint equation instead of the objective function, or forgetting to verify whether a critical point gives a maximum or a minimum.

## Diagrams

![Substituting L = 120 − 2w turns the 3-sided fenced pen into the single-variable area A(w) = 120w − 2w².](./assets/diagrams/applied-optimization-problems-picture-1.svg)

## Connections

- **Interactive lesson:** [Applied optimization problems on Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/applied-optimization-problems/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/applied-optimization-problems.md)
- **Previous in unit:** [Extrema, MVT, and concavity](./extrema-mean-value-theorem-and-concavity.md)
- **Builds on:** [Extrema, MVT, and concavity](../../calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity.md) — Applying closed-interval tests and derivative tests to prove global optimality.
