---
id: c451ad4e-b584-5041-84f3-c72f2d591aad
slug: sketching-a-polynomial-from-its-features
title: Sketching a polynomial from its features
summary: To sketch a factored polynomial, mark its zeros, cross or touch at each by multiplicity, plot
  the y-intercept, set both ends by the leading term, and test one point in each interval the zeros make.
extractiveSummary: To sketch a factored polynomial, mark its zeros, cross or touch at each by multiplicity,
  plot the y-intercept, set both ends by the leading term, and test one point in each interval the zeros
  make.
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
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  - college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  - college-algebra/rational-functions/graphing-a-rational-function-from-its-features
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Sketching a polynomial from its features

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md).

## The Idea

To sketch a factored polynomial, mark its zeros, cross or touch at each by multiplicity, plot the y-intercept, set both ends by the leading term, and test one point in each interval the zeros make.

## The Rule

- For a nonconstant polynomial in factored form, the zeros cut the x-axis into intervals, and f(x) keeps one sign on each, the sign at any test point inside it.
- Odd multiplicity: the graph crosses. Even multiplicity: it touches and turns back, staying on the same side, above or below as the other factors and the sign in front decide.
- The y-intercept is (0, f(0)). The two ends follow the leading term.

## How It Works

1. Factor fully, combining powers of factors with the same zero. Find each real zero with its multiplicity: a zero of odd multiplicity crosses, flattening as it crosses when the multiplicity is 3 or more, and a zero of even multiplicity touches and turns back.
2. Find the y-intercept: put in 0 to get (0, f(0)).
3. Multiply the highest-power term of each factor, raised to its factor's power, and any number in front: for (x + 1)(x − 2)², x · x² = x³, the leading term. Even degree: both ends go up if its number is positive, down if negative. Odd degree: positive falls on the left and rises on the right; negative is the reverse.
4. Work out f at one test input inside each interval the real zeros make, the two outer ones included: a positive output means above the axis, negative below. With no real zeros, the whole axis is one interval.
5. Draw one smooth, unbroken curve through the points. A test point gives the exact height at its input, but the exact height of a hill or valley off the axis needs more than the sketch. Check that sides switch only at odd multiplicities, and that the curve fits the test signs and both ends.

## Worked Example

**Question:** Sketch the graph of f(x) = (x + 1)(x − 2)².

1. Zeros: −1 (multiplicity 1, crosses) and 2 (multiplicity 2, touches).
2. y-intercept: f(0) = (1)(−2)² = 4, so (0, 4).
3. Leading term x · x² = x³: odd degree and positive, so the left end goes down and the right end goes up.
4. Tests: f(−2) = −16, f(0) = 4, f(1) = 2 and f(3) = 4. Below the x-axis for x < −1; above for −1 < x < 2 and for x > 2.
5. Draw: up from the lower left, across at (−1, 0), through (0, 4) and (1, 2), touching (2, 0), then up.

**Answer:** Cross at (−1, 0), touch at (2, 0), y-intercept (0, 4), left end down, right end up.

## Watch Out

Switching sides at every zero. The graph switches sides only at odd multiplicity; at even multiplicity it stays on the same side.

## Quick Check

**Check:** f(x) = (x − 1)²(x + 3) is positive just right of x = 1. What is its sign just left of x = 1?

- Positive
- Negative
- Zero
- It cannot be told

**Answer:** Positive

**Why:** 1 has even multiplicity, so the graph touches there and stays on the same side.

## Spoken Summary

Sketching a polynomial is like drawing a trail map from landmarks. Their multiplicities tell it to cross or touch. The leading term sets where the far ends go. A test point in each stretch between the zeros, and beyond them, tells which side of the axis that stretch is on. With no real zeros, one test point covers the whole axis. For x plus one, times the square of x minus two, the graph rises from the lower left, crosses at negative one, passes through zero, four, touches at two, and rises again.

## Connections

- **Interactive lesson:** [Sketching a polynomial from its features on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md)
- **Previous in unit:** [The Intermediate Value Theorem](./the-intermediate-value-theorem.md)
- **Next in unit:** [Writing a formula from a graph](./writing-a-formula-from-a-graph.md)
- **Builds on:** [Zeros from the factored form](../../college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md) — Finding the zeros from the factors
- **Builds on:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Crossing at odd multiplicity and touching at even multiplicity
- **Builds on:** [The Intermediate Value Theorem](../../college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem.md) — Keeping one sign on each interval between neighboring zeros
- **Builds on:** [End behavior of a polynomial comes from its leading term](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md) — Drawing the ends from the leading term
- **Comes back in:** [Graphing a rational function from its features](../../college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md) — Testing one point per interval because the sign holds between split points
