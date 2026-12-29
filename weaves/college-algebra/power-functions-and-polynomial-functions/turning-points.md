---
id: 069c3a6f-d659-5b73-98c8-098f240c10c4
slug: turning-points
title: Turning points
summary: A turning point is where a polynomial graph changes from rising to falling, a peak, or from falling
  to rising, a valley; a polynomial of degree n ≥ 1 has at most n − 1.
extractiveSummary: A turning point is where a polynomial graph changes from rising to falling, a peak,
  or from falling to rising, a valley; a polynomial of degree n ≥ 1 has at most n − 1.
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
  - college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Turning points

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/turning-points/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/turning-points.md).

## The Idea

A turning point is where a polynomial graph changes from rising to falling, a peak, or from falling to rising, a valley; a polynomial of degree n ≥ 1 has at most n − 1.

## The Rule

- A turning point is a peak, where rising changes to falling, or a valley, where falling changes to rising.
- A polynomial of degree n ≥ 1 has at most n − 1 turning points.

## How It Works

1. Check that it can be a polynomial graph: an output for every real input, no corners, holes, jumps or vertical asymptotes, and, unless it is constant, each far end heading up or down without bound, though it may level off briefly in between. Passing only leaves a polynomial possible. Read left to right, marking each change of direction; a crossing counts only if the graph turns there.
2. Do not count the ends, or a flat spot where the graph keeps going the same way. Count the turns you see, t. Turns outside the window, or between a table's inputs, can be missed, so t is a minimum unless the whole graph is shown or fully described.
3. For a nonconstant polynomial, t ≤ n − 1 gives a degree of at least t + 1. A flat line has no turns; it is constant, so stop there. A curved graph is not degree 1.
4. For a nonconstant polynomial, check the ends: matching ends need an odd number of turns and an even degree; opposite ends need an even number of turns, including 0, and an odd degree. If they disagree, recount and look outside the window.
5. Turns give 'at least' for the degree, and the degree gives 'at most' for the turns; from these bounds alone, never say 'exactly', except that degree 1 has exactly 0 turns.

## Worked Example

**Question:** A polynomial's graph falls from the upper left to a valley at (−2, −13), climbs to a peak at (0, 3), drops to a valley at (2, −13), then climbs forever. What is its smallest possible degree?

1. It changes direction 3 times, and the description covers the whole graph: t = 3. A table of points alone could miss a turn between its inputs.
2. t ≤ n − 1 gives n ≥ 4.
3. Both ends point up, so the degree is even and the leading coefficient is positive.
4. f(x) = x^{4} − 8x² + 3 = (x² − 4)² − 13 fits all of it.

**Answer:** 3 turning points require degree at least 4, and the degree-4 formula shows that 4 is possible.

## Watch Out

Reading 'at most' as 'exactly'. A degree 3 polynomial need not have 2 turning points: y = x³ has none. And 3 turning points could come from degree 6, not only 4.

## Quick Check

**Check:** What is the most turning points a degree 5 polynomial can have?

- 4
- 5
- 6
- 3

**Answer:** 4

**Why:** A polynomial of degree n ≥ 1 has at most n − 1 turning points: 5 − 1 = 4, and y = x^{5} − 5x³ + 4x has all four.

## Spoken Summary

A turning point is where a graph changes direction: from rising to falling at a peak, or from falling to rising at a valley. Read the whole graph from left to right and count the changes; turns outside the picture are easy to miss. A nonconstant polynomial of degree n can turn at most n minus one times. So a graph with three turns needs a degree of at least four. From the bound alone, never say exactly, only at most or at least, except that a straight line of degree one has exactly zero turns.

## Diagrams

![The graph of y = x² for x from −3 to 3.](./assets/diagrams/turning-points-picture-1.svg)

## Connections

- **Interactive lesson:** [Turning points on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/turning-points/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/turning-points.md)
- **Previous in unit:** [Intercepts of a polynomial](./intercepts-of-a-polynomial.md)
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Using the degree to bound the number of turns
