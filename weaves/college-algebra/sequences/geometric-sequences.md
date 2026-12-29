---
id: b9e3de5d-a04e-5f07-90a8-ca69528a4a12
slug: geometric-sequences
title: Geometric sequences
summary: In a **geometric sequence** each term is the one before times the same nonzero number.
extractiveSummary: In a **geometric sequence** each term is the one before times the same nonzero number.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - sequences
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- sequences
relationships:
  prerequisites: &id001
  - college-algebra/sequences/recursive-formulas
  - college-algebra/sequences/arithmetic-sequences
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Geometric sequences

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Sequences on [Quarry School](https://quarry.school/courses/college-algebra/sequences/geometric-sequences/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/geometric-sequences.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In a **geometric sequence** each term is the one before times the same nonzero number. That number is the **common ratio**, r, and the first term is not 0. In 3, 6, 12, 24, … every term is 2 times the term before, so r = 2. A ratio between 0 and 1 makes the terms shrink in size, as in 80, 40, 20, 10, … with r = [[1|2]], and a negative ratio makes the signs alternate, as in 2, −6, 18, −54, … with r = −3. It is like folding a sheet of paper: each fold doubles the layers, 2, 4, 8, 16, so the count is multiplied, not added to, at every step.

## Core Rule

A sequence with a_{1} ≠ 0 is geometric when a_{n} = r · a_{n−1} at every position n ≥ 2 of the sequence, with the same nonzero number r. Then every term is nonzero, each ratio [[a_{n}|a_{n−1}]] equals r, and a_{n} = a_{1} · r^{n−1} for every position n.

## Key Steps

1. Check that no term shown is 0. Then, with at least two terms shown, divide consecutive terms to find r, and check that every ratio shown is the same; a single nonzero term alone fits every nonzero r.
2. Write a_{n} = a_{1} · r^{n−1} with the first term and r.
3. To find a term, put its position in for n and compute the power before multiplying.
4. To find r from two terms, divide the later by the earlier: the quotient is r raised to the number of steps between them. Then take the root that matches that number of steps: an odd number of steps gives one real r; an even number gives two real values, r and −r, when the quotient is positive, and no real r when the quotient is negative.

## Watch Out

Testing for a geometric sequence by subtracting. For 3, 6, 12, 24 the differences are 3, 6 and 12, which are not constant, yet the list is geometric because each ratio is 2. When no term is 0, dividing consecutive terms is the test for a common ratio; subtracting them is the test for a common difference.

## Diagrams

![A table of the inputs n and the outputs a_(n): 1 gives 3, 2 gives 6, 3 gives 12, 4 gives 24 and 5 gives 48.](./assets/diagrams/geometric-sequences-picture-1.svg)

## Connections

- **Interactive lesson:** [Geometric sequences on Quarry School](https://quarry.school/courses/college-algebra/sequences/geometric-sequences/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/geometric-sequences.md)
- **Previous in unit:** [Arithmetic sequences](./arithmetic-sequences.md)
- **Builds on:** [Recursive formulas](../../college-algebra/sequences/recursive-formulas.md) — Building each term from the term before it
- **Builds on:** [Arithmetic sequences](../../college-algebra/sequences/arithmetic-sequences.md) — Telling a common ratio from a common difference
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Seeing the step count in the exponent, as in an exponential function
