---
id: 16597920-b4a7-54a5-bf30-881c407cc9bf
slug: zeros-from-the-factored-form
title: Zeros from the factored form
summary: When a polynomial is written as one product of factors, its zeros are exactly the inputs that
  make a factor 0, and each real zero c marks the x-intercept (c, 0).
extractiveSummary: When a polynomial is written as one product of factors, its zeros are exactly the inputs
  that make a factor 0, and each real zero c marks the x-intercept (c, 0).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - graphs-of-polynomial-functions
tags:
- college-algebra
- graphs-of-polynomial-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  - college-algebra/zeros-of-polynomial-functions/the-factor-theorem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Zeros from the factored form

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md).

## The Idea

When a polynomial is written as one product of factors, its zeros are exactly the inputs that make a factor 0, and each real zero c marks the x-intercept (c, 0).

## The Rule

- If f(x) = (x − c) · (other factors), then f(c) = 0: c is a zero of f, and the graph meets the x-axis at (c, 0).
- A product is 0 exactly when at least one factor is 0. So x + c gives −c, a lone x gives 0, and a factor that is a nonzero number gives no zero.

## How It Works

1. Check the shape: the formula must be one product, with nothing added or subtracted outside the factors. If it is not, factor it first.
2. Skip any factor that is a nonzero number: it can never make the product 0.
3. Set each factor that holds x equal to 0, and keep every real solution: x + 4 = 0 gives x = −4, a lone x gives x = 0, and x² − 9 = 0 gives 3 and −3. A factor x² + k, with k positive, has no real zero.
4. List the distinct zeros from smallest to largest, and write each real zero c as the point (c, 0).
5. Check: put each zero into the original formula; the output must be 0.

## Worked Example

**Question:** Find every zero of f(x) = −2x(x + 4)(x − 1).

1. It is one product: −2 · x · (x + 4) · (x − 1).
2. Skip −2: it is never 0.
3. x = 0; x + 4 = 0 gives x = −4; x − 1 = 0 gives x = 1.
4. Check: f(−4) = −2 · (−4) · 0 · (−5) = 0, f(0) = −2 · 0 · 4 · (−1) = 0 and f(1) = −2 · 1 · 5 · 0 = 0.

**Answer:** The zeros are −4, 0 and 1; on the graph, the points (−4, 0), (0, 0) and (1, 0).

## Watch Out

Copying the sign inside a factor. In x + 4, the zero is −4, not 4: solve the factor equal to 0, then put the answer back in to check.

## Quick Check

**Check:** What are the zeros of f(x) = 3(x − 5)(x + 2)?

- 5 and −2
- −5 and 2
- 3, 5 and −2
- 5 and 2

**Answer:** 5 and −2

**Why:** x − 5 = 0 gives 5, x + 2 = 0 gives −2, and the factor 3 is never 0.

## Spoken Summary

Think of lights wired in one string. One failed bulb turns the whole string off. A product works the same way: if one factor is zero, the whole product is zero. So when a polynomial is written as factors multiplied together, set each factor that holds x equal to zero and solve. For negative two x, times x plus four, times x minus one, skip the negative two, since it is never zero. The lone x gives zero, x plus four gives negative four, and x minus one gives one. Watch the sign: in x plus a positive number, the zero is negative. When a number multiplies x, solve the factor equation. Each real zero c gives the point c, zero, where the graph meets the x-axis.

## Diagrams

![The graph of y = (x − 0.5)² − 6.25 for x from −4 to 5.](./assets/diagrams/zeros-from-the-factored-form-picture-1.svg)

## Connections

- **Interactive lesson:** [Zeros from the factored form on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md)
- **Next in unit:** [Multiplicity and what the graph does at a zero](./multiplicity-and-what-the-graph-does-at-a-zero.md)
- **Builds on:** [Intercepts of a polynomial](../../college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial.md) — Finding x-intercepts by setting each factor to zero
- **Comes back in:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Finding each zero from its factor before counting repeats
- **Comes back in:** [Sketching a polynomial from its features](../../college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md) — Finding the zeros from the factors
- **Comes back in:** [Writing a formula from a graph](../../college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md) — Turning each zero back into a factor
- **Comes back in:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Setting a linear factor equal to zero to find its zero c
