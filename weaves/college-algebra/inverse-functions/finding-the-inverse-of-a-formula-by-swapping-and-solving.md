---
id: 3e7650ab-3385-5567-9ae5-db5162b97b7b
slug: finding-the-inverse-of-a-formula-by-swapping-and-solving
title: Finding the inverse of a formula by swapping and solving
summary: To find the inverse of a one-to-one function given by a formula, write y = f(x), swap x and y,
  and solve for y.
extractiveSummary: To find the inverse of a one-to-one function given by a formula, write y = f(x), swap
  x and y, and solve for y.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - inverse-functions
tags:
- college-algebra
- inverse-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  - college-algebra/inverse-functions/domain-and-range-trade-places
  - college-algebra/inverse-functions/checking-that-two-functions-are-inverses
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Finding the inverse of a formula by swapping and solving

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md).

## The Idea

To find the inverse of a one-to-one function given by a formula, write y = f(x), swap x and y, and solve for y.

## The Rule

- For a one-to-one f: write y = f(x), swap x and y to get x = f(y), solve for y, and name the result f^{−1}(x).
- If solving gives ±√{ }, keep the solution for y that satisfies the original input restriction of f.
- The domain of f^{−1} is the range of f.

## How It Works

1. Check that f is one-to-one on the domain you are using, including any restriction the problem gives. If two inputs share an output, stop: there is no inverse yet.
2. Write y in place of f(x), with any domain condition beside it.
3. Swap the letters: every x becomes y and every y becomes x, in the condition too.
4. Solve for y. When you undo a square, write both signs, ±, and keep the solution for y that satisfies the original input restriction of f. For f(x) = [[ax + b|cx + d]], rebuild the inverse each time rather than memorize it. Write the result as f^{−1}(x), with its domain, the range of f.
5. Spot check: send an input that f accepts, preferably not 0 or 1, through f, then f^{−1}. To verify, put the formulas together in both orders: each must give back every allowed starting input.

## Worked Example

**Question:** Find the inverse function of f(x) = 4x − 7.

1. The graph is a slanted line, so f is one-to-one.
2. y = 4x − 7
3. Swap: x = 4y − 7
4. Add 7 to both sides: x + 7 = 4y
5. Divide both sides by 4: [[x + 7|4]] = y

**Answer:** f^{−1}(x) = [[x + 7|4]], with domain all real numbers, the range of f.

## Watch Out

Two mistakes with a square root: assuming the positive root, and leaving both signs in the answer. After x = y², write y = ±√{x}, then keep the one sign that fits the condition on y: √{x} for y ≥ 0, and −√{x} for y ≤ 0.

## Quick Check

**Check:** What is the inverse of f(x) = 2x + 3?

- [[x − 3|2]]
- [[x + 3|2]]
- 2x − 3
- [[1|2x + 3]]

**Answer:** [[x − 3|2]]

**Why:** Swap: x = 2y + 3. Subtract 3 and divide by 2: y = [[x − 3|2]]. The −1 in f^{−1} names the inverse, not a power, so it is not [[1|2x + 3]].

## Spoken Summary

Think of wrapping a gift. To unwrap it, you undo each step in the opposite order. A formula is a wrapping recipe, and its inverse is the unwrapping recipe. First make sure the function is one-to-one. Write y for the output, then swap the letters x and y, in any domain condition too, and get y alone. If a plus-or-minus appears, keep the solution that satisfies the original function's input restriction. The inverse's domain is the range of f. For four x minus seven, the inverse is x plus seven, all divided by four. A one-number check can catch a mistake.

## Connections

- **Interactive lesson:** [Finding the inverse of a formula by swapping and solving on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md)
- **Previous in unit:** [Restricting a domain so an inverse exists](./restricting-a-domain-so-an-inverse-exists.md)
- **Builds on:** [Restricting a domain so an inverse exists](../../college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md) — Carrying a restricted domain into the swapped equation
- **Builds on:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Using that the inverse's domain is the original range
- **Builds on:** [Checking that two functions are inverses](../../college-algebra/inverse-functions/checking-that-two-functions-are-inverses.md) — Checking the inverse by composing back to the start
- **Comes back in:** [Finding the inverse of a quadratic on a cut domain](../../college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain.md) — Swapping x and y and solving for y
- **Comes back in:** [Inverses of other polynomials](../../college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials.md) — Swapping x and y and solving for y
- **Comes back in:** [Inverses of rational functions](../../college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md) — Swapping x and y and solving for y
