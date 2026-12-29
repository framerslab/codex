---
id: 96b60c08-102b-5da6-85a7-6d8398dca5ed
slug: restricting-a-domain-so-an-inverse-exists
title: Restricting a domain so an inverse exists
summary: When a function fails the horizontal line test, keep a piece of its inputs on which it is one-to-one,
  and on that piece it has an inverse function.
extractiveSummary: When a function fails the horizontal line test, keep a piece of its inputs on which
  it is one-to-one, and on that piece it has an inverse function.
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
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/domain-and-range-trade-places
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  - college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse
  - trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Restricting a domain so an inverse exists

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md).

## The Idea

When a function fails the horizontal line test, keep a piece of its inputs on which it is one-to-one, and on that piece it has an inverse function.

## The Rule

- A restricted domain is a smaller set of inputs than the full domain.
- Choose a restricted domain on which f is one-to-one. The usual choice also keeps every output of f.
- For f(x) = x², the usual restricted domain is x ≥ 0, written [0, ∞).
- The domain of f^{−1} is the range of the kept piece, and the range of f^{−1} is the restricted domain. An output the piece loses is not in the domain of f^{−1}.

## How It Works

1. Run the horizontal line test. If every horizontal line meets the graph at most once, no restriction is needed.
2. If the graph turns around once, as a parabola does, find the turn. For a shifted square such as (x − 2)², it is where the part being squared is 0.
3. Use the restriction the problem tells you to use. If it asks whether a proposed restriction works, test that exact piece. Otherwise, for a graph with one turn, keep the turning point if it is allowed and the allowed inputs on one side: the side named, or usually the right.
4. Run the horizontal line test on the kept piece. If it fails, as x² on [−1, 3] does because −1 and 1 share an output, make the piece smaller, such as [0, 3], and test again. Then check which outputs it keeps, and write the restricted domain beside the formula.
5. Trade places: the domain of f^{−1} is the range of the kept piece, and the range of f^{−1} is the restricted domain. Every answer of f^{−1} must lie in the restricted domain.

## Worked Example

**Question:** f(x) = x² fails the horizontal line test. Choose a restricted domain so f has an inverse, give the domain and range of f^{−1}, and find f^{−1}(25).

1. f(−5) = 25 and f(5) = 25, so f is not one-to-one on all x.
2. x² turns at x = 0. Keep x ≥ 0, written [0, ∞).
3. On that piece the graph only climbs, and its range is still [0, ∞).
4. Domain of f^{−1}: [0, ∞). Range of f^{−1}: [0, ∞).
5. f^{−1}(25) = 5, since 5² = 25 and 5 ≥ 0.

**Answer:** Restricted domain [0, ∞); f^{−1} has domain [0, ∞) and range [0, ∞); f^{−1}(25) = 5.

## Watch Out

Restricting the domain and then forgetting it. Once you keep x ≥ 0 for x², the input −3 is gone, so f^{−1}(9) is 3 only. Write the restricted domain beside the formula, and check that every output of the inverse lies in the restricted domain of f.

## Quick Check

**Check:** f(x) = x² with x ≥ 0. What is f^{−1}(16)?

- 4
- −4
- 4 or −4
- 256

**Answer:** 4

**Why:** Only inputs 0 or more are kept, and 4² = 16, so f^{−1}(16) = 4.

## Spoken Summary

Picture a sign that says five miles from town, but not which side. You cannot work back to one spot. Now agree to use only the town and the road east of it. On that half, five miles names exactly one spot. Restricting a domain works the same way. When two inputs share an output, keep only a piece where every output comes from one input. For x squared, negative five and five both give twenty-five. Keep x at zero or more, and f inverse of twenty-five is five only. Write the restriction beside the formula every time.

## Diagrams

![The graph of y = x² for x from 0 to 3, with the domain and the range marked.](./assets/diagrams/restricting-a-domain-so-an-inverse-exists-picture-1.svg)

## Connections

- **Interactive lesson:** [Restricting a domain so an inverse exists on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md)
- **Previous in unit:** [Reading an inverse from a table and from a graph](./reading-an-inverse-from-a-table-and-from-a-graph.md)
- **Next in unit:** [Finding the inverse of a formula by swapping and solving](./finding-the-inverse-of-a-formula-by-swapping-and-solving.md)
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Choosing a piece of the domain that passes the horizontal line test
- **Builds on:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Trading the restricted domain and the range for the inverse
- **Comes back in:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Carrying a restricted domain into the swapped equation
- **Comes back in:** [Why a quadratic needs its domain cut to have an inverse](../../college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md) — Keeping half of the inputs so each output has one input
- **Comes back in:** [Why a trig function needs its domain cut before it can have an inverse](../../trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md) — Cutting the domain so the function becomes one-to-one
