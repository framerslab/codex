---
id: 81df6f19-35d3-59ae-a68d-e5977efd5f66
slug: domain-and-range-trade-places
title: Domain and range trade places
summary: 'If f is one-to-one, its inverse takes in the outputs of f and gives back its inputs: the domain
  of f^{−1} is the range of f, and the range of f^{−1} is the domain of f.'
extractiveSummary: 'If f is one-to-one, its inverse takes in the outputs of f and gives back its inputs:
  the domain of f^{−1} is the range of f, and the range of f^{−1} is the domain of f.'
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
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  - college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Domain and range trade places

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/domain-and-range-trade-places/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/domain-and-range-trade-places.md).

## The Idea

If f is one-to-one, its inverse takes in the outputs of f and gives back its inputs: the domain of f^{−1} is the range of f, and the range of f^{−1} is the domain of f.

## The Rule

- If f is one-to-one: domain of f^{−1} = range of f.
- If f is one-to-one: range of f^{−1} = domain of f.

## How It Works

1. Make sure f is one-to-one, meaning no two inputs share an output, so that f^{−1} exists.
2. Find the domain of f: every input it allows.
3. Find the range of f: every output it actually produces.
4. Trade the two lists, keeping each list's brackets with it: the domain of f^{−1} is the range of f, and the range of f^{−1} is the domain of f.
5. Check one pair: if b = f(a), then b must be in the domain of the inverse, and a in the range of the inverse.

## Worked Example

**Question:** f(x) = √{x − 2} + 1 is one-to-one. Without a formula for f^{−1}, find the domain and the range of f^{−1}.

1. Domain of f: the expression under the square root, x − 2, must be 0 or more, so x ≥ 2: [2, ∞), which means 2 and every number above it.
2. Range of f: the root starts at 0 and reaches every number above it, and adding 1 shifts every output up by 1, so the outputs are 1 and every number above it: [1, ∞).
3. Domain of f^{−1} = range of f = [1, ∞)
4. Range of f^{−1} = domain of f = [2, ∞)

**Answer:** The domain of f^{−1} is [1, ∞), and its range is [2, ∞).

## Watch Out

Writing the domain of f again as the domain of f^{−1}. The two lists trade places. Write two labeled lines first, goes into f^{−1} and comes out of f^{−1}, and fill the first from the outputs of f.

## Quick Check

**Check:** A one-to-one function f has domain [0, 4] and range [3, 11]. What is the domain of f^{−1}?

- [3, 11]
- [0, 4]
- [0, 11]

**Answer:** [3, 11]

**Why:** f is one-to-one, so f^{−1} exists, and its domain is the range of f: [3, 11].

## Spoken Summary

When a function is one-to-one, so no two inputs share an output, its outputs become the inputs of its inverse, and its inputs become the outputs. Picture a coat check. The coats the counter accepts are its domain. The tickets it hands out are its range. When the counter runs backward, it takes only the tickets it handed out and gives back coats. So the two lists trade places. For f, take the square root of the whole quantity x minus two, then add one. It takes inputs of two or more and gives outputs of one or more. So f inverse takes inputs of one or more and gives outputs of two or more.

## Diagrams

![A mapping diagram: 1 goes to 5, 2 goes to 7 and 3 goes to 9. It is a function.](./assets/diagrams/domain-and-range-trade-places-picture-1.svg)

## Connections

- **Interactive lesson:** [Domain and range trade places on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/domain-and-range-trade-places/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/domain-and-range-trade-places.md)
- **Previous in unit:** [One-to-one functions and the horizontal line test](./one-to-one-functions-and-the-horizontal-line-test.md)
- **Next in unit:** [Reading an inverse from a table and from a graph](./reading-an-inverse-from-a-table-and-from-a-graph.md)
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Confirming the function is one-to-one so its inverse exists
- **Builds on:** [Undoing a function, and what f^-1 means](../../college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md) — Reading f(a) = b and f inverse of b = a as the same fact
- **Comes back in:** [Restricting a domain so an inverse exists](../../college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md) — Trading the restricted domain and the range for the inverse
- **Comes back in:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Using that the inverse's domain is the original range
- **Comes back in:** [Finding the inverse of a quadratic on a cut domain](../../college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain.md) — Trading domain and range between the function and its inverse
- **Comes back in:** [Inverses of rational functions](../../college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md) — Trading domain and range for the inverse
- **Comes back in:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Trading domain and range between sine and its inverse
