---
id: 7a361521-1117-59dc-992c-bcab26950ae9
slug: the-intermediate-value-theorem
title: The Intermediate Value Theorem
summary: If a polynomial's outputs at two inputs have opposite signs, its unbroken graph must cross the
  x-axis between them, so at least one zero lies there.
extractiveSummary: If a polynomial's outputs at two inputs have opposite signs, its unbroken graph must
  cross the x-axis between them, so at least one zero lies there.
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
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The Intermediate Value Theorem

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem.md).

## The Idea

If a polynomial's outputs at two inputs have opposite signs, its unbroken graph must cross the x-axis between them, so at least one zero lies there.

## The Rule

- Intermediate Value Theorem: let f be a polynomial and a < b. If f(a) and f(b) have opposite signs, there is at least one c with a < c < b and f(c) = 0.
- General version: f takes every value between f(a) and f(b) at some input between a and b.
- Matching signs prove nothing either way: the graph could stay on one side, touch the axis and turn back, or cross and come back.

## How It Works

1. Check that f is a polynomial, so its graph is unbroken: a break anywhere in the interval can spoil the test.
2. Work out f(a) and f(b), doing powers first, and write the sign of each. A minus sign in front of a power comes after it: −2^{4} = −16, but (−2)^{4} = 16.
3. If an output is exactly 0, that input is a zero: report it, and note that a zero at an endpoint does not promise another one inside. If the signs are opposite, say: by the Intermediate Value Theorem, there is at least one zero between a and b. If they match, draw no conclusion.
4. To narrow it, test inputs between them, such as tenths, and keep a neighboring pair whose signs differ. If a test gives exactly 0, report that zero and stop.
5. The theorem tells you where a zero is trapped, not its exact value or how many zeros there are.

## Worked Example

**Question:** Let f(x) = x³ + x − 3. (a) Show that f has a zero between 1 and 2. (b) Find two neighboring tenths that a zero lies between.

1. f(1) = 1 + 1 − 3 = −1, negative. f(2) = 8 + 2 − 3 = 7, positive.
2. Opposite signs: at least one zero lies between 1 and 2.
3. f(1.1) = 1.331 + 1.1 − 3 = −0.569 and f(1.2) = 1.728 + 1.2 − 3 = −0.072: still negative.
4. f(1.3) = 2.197 + 1.3 − 3 = 0.497: positive. The sign flips between 1.2 and 1.3.

**Answer:** (a) f(1) = −1 and f(2) = 7 have opposite signs, so f has at least one zero between 1 and 2. (b) At least one zero lies between 1.2 and 1.3.

## Watch Out

Deciding there is no zero because two outputs have the same sign. Between them, the graph may touch the axis and turn back, or cross and come back.

## Quick Check

**Check:** For a polynomial p, p(0) = 3 and p(1) = −2. What can you conclude?

- At least one zero lies between 0 and 1
- No zero lies between 0 and 1
- Exactly one zero lies between 0 and 1
- The zero is 0.5

**Answer:** At least one zero lies between 0 and 1

**Why:** The outputs have opposite signs, so the theorem promises at least one zero between 0 and 1, not exactly one.

## Spoken Summary

Picture an unbroken trail that starts below sea level and ends above it. Somewhere, it must pass through sea level. A polynomial's graph is unbroken too. If its output is negative at one input and positive at another, the graph must cross the x-axis between them. That is the Intermediate Value Theorem, and intermediate means in between. For x cubed plus x minus three, the output at one is negative one, and at two it is seven. So a zero lies between one and two. Testing tenths traps a zero between one point two and one point three. If the signs match, you learn nothing.

## Diagrams

![The graph of y = x³ − 2 for x from −1 to 2.5.](./assets/diagrams/the-intermediate-value-theorem-picture-1.svg)

## Connections

- **Interactive lesson:** [The Intermediate Value Theorem on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/the-intermediate-value-theorem.md)
- **Previous in unit:** [Multiplicity and what the graph does at a zero](./multiplicity-and-what-the-graph-does-at-a-zero.md)
- **Next in unit:** [Sketching a polynomial from its features](./sketching-a-polynomial-from-its-features.md)
- **Builds on:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Allowing for zeros where the graph touches and turns without a sign change
- **Comes back in:** [Sketching a polynomial from its features](../../college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md) — Keeping one sign on each interval between neighboring zeros
