---
id: ed0b7578-6981-5b3c-b0d1-3d2d8f6e1c74
slug: intercepts-of-a-polynomial
title: Intercepts of a polynomial
summary: A polynomial's y-intercept is the point (0, f(0)), and its x-intercepts are the points (c, 0)
  for each real number c with f(c) = 0, often found by factoring and the zero product property.
extractiveSummary: A polynomial's y-intercept is the point (0, f(0)), and its x-intercepts are the points
  (c, 0) for each real number c with f(c) = 0, often found by factoring and the zero product property.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - power-functions-and-polynomial-functions
tags:
- college-algebra
- mathematics
- power-functions-and-polynomial-functions
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/power-functions-and-polynomial-functions/turning-points
  - college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form
  - college-algebra/rational-functions/intercepts-of-a-rational-function
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Intercepts of a polynomial

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial.md).

## The Idea

A polynomial's y-intercept is the point (0, f(0)), and its x-intercepts are the points (c, 0) for each real number c with f(c) = 0, often found by factoring and the zero product property.

## The Rule

- y-intercept: (0, f(0)); written term by term, f(0) is the constant term, or 0 if no constant term is written.
- x-intercepts: the points (c, 0) for every real number c with f(c) = 0. Keep only real solutions.
- Zero product property: if A · B = 0, then A = 0 or B = 0.

## How It Works

1. For the y-intercept, put in x = 0, and write (0, f(0)); written term by term, f(0) is the constant term, or 0 if no constant term is written.
2. For the x-intercepts, set the output equal to 0. If f(x) = 0 for every x, every point (x, 0) is an x-intercept: stop there.
3. Factor, and keep a shared x as a factor: x² − 5x = x(x − 5), never dividing it out. For x² + bx + c with integers b and c, look for two integers that multiply to c and add to b; if none works, another method is needed. Multiply back to check.
4. Set each factor with x equal to 0, and solve each small equation, keeping only real solutions.
5. Write each x-intercept as (c, 0), and check each c in the original formula.

## Worked Example

**Question:** Find the y-intercept and the x-intercepts of f(x) = 2x² − 4x − 30.

1. f(0) = −30, so the y-intercept is (0, −30).
2. 2x² − 4x − 30 = 0 gives 2(x² − 2x − 15) = 0.
3. 3 and −5 multiply to −15 and add to −2: 2(x + 3)(x − 5) = 0.
4. The 2 out front is never 0, so x + 3 = 0 or x − 5 = 0: x = −3 or x = 5.
5. Check: f(−3) = 18 + 12 − 30 = 0 and f(5) = 50 − 20 − 30 = 0

**Answer:** y-intercept (0, −30); x-intercepts (−3, 0) and (5, 0).

## Watch Out

Reading the number in a bracket with its sign unchanged. The factor x + 3 gives the intercept −3, not 3, because −3 makes x + 3 equal 0. Solve each factor's own equation, then check each intercept in the original formula.

## Quick Check

**Check:** What are the x-intercepts of f(x) = (x − 1)(x + 4)?

- (1, 0) and (−4, 0)
- (−1, 0) and (4, 0)
- (1, 0) and (4, 0)
- (0, −4)

**Answer:** (1, 0) and (−4, 0)

**Why:** x − 1 = 0 gives 1, and x + 4 = 0 gives −4.

## Spoken Summary

Every point on the y-axis has input zero, so the y-intercept comes from putting in zero. For a polynomial written term by term, that is just the constant term. Every point on the x-axis has height zero, so the x-intercepts come from setting the output to zero and solving. Factor the polynomial if you can, and use the zero product property: if a product is zero, at least one of its factors is zero, so set each factor to zero and solve. If factoring fails, solve another way. Only real solutions give points on the x-axis. For two x squared minus four x minus thirty, the factors give x equals negative three and five.

## Diagrams

![The graph of y = (x − 1)² − 4 for x from −3 to 5.](./assets/diagrams/intercepts-of-a-polynomial-picture-1.svg)

## Connections

- **Interactive lesson:** [Intercepts of a polynomial on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial.md)
- **Previous in unit:** [End behavior of a polynomial comes from its leading term](./end-behavior-of-a-polynomial-comes-from-its-leading-term.md)
- **Next in unit:** [Turning points](./turning-points.md)
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Reading f(0) as the constant term
- **Comes back in:** [Zeros from the factored form](../../college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md) — Finding x-intercepts by setting each factor to zero
- **Comes back in:** [Intercepts of a rational function](../../college-algebra/rational-functions/intercepts-of-a-rational-function.md) — Finding the y-intercept by putting 0 in for x
