---
id: 58076c43-1498-57b0-adc8-cd57b7355c33
slug: multiplicity-and-what-the-graph-does-at-a-zero
title: Multiplicity and what the graph does at a zero
summary: 'The multiplicity of a zero counts how many times its factor appears: at an odd count the graph
  crosses the x-axis, and at an even count it touches the axis and turns back.'
extractiveSummary: 'The multiplicity of a zero counts how many times its factor appears: at an odd count
  the graph crosses the x-axis, and at an even count it touches the axis and turns back.'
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
  - college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  - college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
  - college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Multiplicity and what the graph does at a zero

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md).

## The Idea

The multiplicity of a zero counts how many times its factor appears: at an odd count the graph crosses the x-axis, and at an even count it touches the axis and turns back.

## The Rule

- For a polynomial that is not the constant 0: if the factor (x − c) appears exactly m times in the factored form, the zero c has multiplicity m.
- Odd m: the graph crosses the x-axis at x = c. Even m: it touches the x-axis at x = c and turns back, staying on the same side, above or below as the other factors decide.
- The larger m is, the flatter the graph lies near x = c.

## How It Works

1. Factor fully: pull out the highest shared power of x, split trinomials, apply an outside power to each factor inside, as (x² − 4)² = (x − 2)²(x + 2)², and add the powers of factors with the same zero.
2. Set each factor that holds x equal to 0 to find each real zero. A factor with no real zero, such as x² + 4, gives no x-intercept.
3. Count each zero's multiplicity: the power on its factor (no written power means 1). A bracket (ax + b)^{m} gives the zero that solves ax + b = 0, with multiplicity m.
4. Odd multiplicity crosses: 1 crosses at a slant, and 3 or more flattens first. Even multiplicity touches and turns back, from above or below.
5. Check: when every factor that holds x is of the form x − c after factoring, the multiplicities add up to the degree. A factor such as x² + 4 adds to the degree without a real zero.

## Worked Example

**Question:** For f(x) = x(x − 3)²(x + 2)³, find each zero, its multiplicity, and whether the graph crosses the x-axis there or touches it and turns back.

1. Factors: x once, (x − 3) twice, (x + 2) three times.
2. Zeros, the inputs that give output 0: 0 with multiplicity 1, 3 with multiplicity 2, and −2 with multiplicity 3.
3. 1 and 3 are odd: the graph crosses at 0 at a slant, and flattens, then crosses, at −2. 2 is even: it touches at 3 and turns back.
4. Check: 1 + 2 + 3 = 6, and x · x² · x³ = x^{6}, so the degree is 6.

**Answer:** x = −2: multiplicity 3, the graph flattens and crosses. x = 0: multiplicity 1, it crosses at a slant. x = 3: multiplicity 2, it touches and turns back.

## Watch Out

Crossing at every zero. The graph crosses only at odd multiplicity; at even multiplicity it touches the axis and turns back.

## Quick Check

**Check:** At which zero of f(x) = (x + 1)²(x − 4) does the graph touch the x-axis and turn back?

- x = −1
- x = 4
- x = 1
- x = −4

**Answer:** x = −1

**Why:** (x + 1) appears twice, an even count, so the graph touches at −1; it crosses at 4.

## Spoken Summary

A graph can cross the x-axis like a bird diving through water, or touch it and turn back, like a stone skipping off it. The multiplicity of a zero tells you which. It counts how many times that zero's factor appears. An odd count makes the graph cross. An even count makes it touch and turn back. Larger counts flatten the curve near the zero. For x, times the square of x minus three, times the cube of x plus two, the factor for zero appears once, so the graph crosses there. The factor for three appears twice: it touches and turns. The factor for negative two appears three times, so the graph flattens, then crosses.

## Diagrams

![The graph of y = (x − 2)² for x from 0 to 4, solid, beside y = (x − 2)³, dashed.](./assets/diagrams/multiplicity-and-what-the-graph-does-at-a-zero-picture-1.svg)

## Connections

- **Interactive lesson:** [Multiplicity and what the graph does at a zero on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md)
- **Previous in unit:** [Zeros from the factored form](./zeros-from-the-factored-form.md)
- **Next in unit:** [The Intermediate Value Theorem](./the-intermediate-value-theorem.md)
- **Builds on:** [Zeros from the factored form](../../college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md) — Finding each zero from its factor before counting repeats
- **Comes back in:** [The Intermediate Value Theorem](../../college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem.md) — Allowing for zeros where the graph touches and turns without a sign change
- **Comes back in:** [Sketching a polynomial from its features](../../college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md) — Crossing at odd multiplicity and touching at even multiplicity
- **Comes back in:** [Writing a formula from a graph](../../college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md) — Choosing even powers for touches and odd powers for crossings
- **Comes back in:** [The Fundamental Theorem of Algebra and complex conjugate pairs](../../college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md) — Counting zeros with multiplicity
- **Comes back in:** [Descartes' Rule of Signs](../../college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs.md) — Counting repeated zeros with their multiplicity
