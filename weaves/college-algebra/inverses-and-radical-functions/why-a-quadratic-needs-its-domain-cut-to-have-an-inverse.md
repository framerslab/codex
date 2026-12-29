---
id: 9ad968a1-233d-552e-880c-781a3f6285af
slug: why-a-quadratic-needs-its-domain-cut-to-have-an-inverse
title: Why a quadratic needs its domain cut to have an inverse
summary: Picture a machine that squares numbers.
extractiveSummary: Picture a machine that squares numbers.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - inverses-and-radical-functions
tags:
- college-algebra
- distilled-summary
- inverses-and-radical-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  - college-algebra/quadratic-functions/the-parabola-and-its-parts
  - college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Why a quadratic needs its domain cut to have an inverse

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a machine that squares numbers. Put in 3 and 9 comes out. Put in −3 and 9 comes out again. Now run the machine backward: hand it 9 and ask what went in. It cannot answer, because two different numbers made 9. An inverse function is that backward machine, and it must give one clear answer every time. The fix is to agree ahead of time to use only half of the inputs, for example only 0 and up. Then 9 can only have come from 3. On the graph, you keep one half of the U-shaped curve, split at its turning point, the vertex. The inputs you keep are called the restricted domain.

## Core Rule

A quadratic f(x) = a(x − h)² + k, with a ≠ 0, has its vertex at (h, k). On all real numbers it is not a one-to-one function, so it has no inverse function. On the restricted domain x >= h (the right half) or x <= h (the left half) it is a one-to-one function, so it has an inverse function. The range does not change: y >= k when a > 0, and y <= k when a < 0.

## Key Steps

1. Find the vertex (h, k). In the form a(x − h)² + k, read it off, remembering that the sign inside the parentheses is the opposite of h. In the form ax² + bx + c, compute h = −[[b|2a]], then k = f(h).
2. Picture the vertical line x = h through the vertex. It splits the parabola into a left half and a right half that mirror each other.
3. Choose one half. If the problem names a side, use that side. If it does not, keep the right half.
4. Write the restricted domain: x >= h, which is [h, ∞), for the right half, or x <= h, which is (−∞, h], for the left half. The vertex stays in either way.
5. Write the range. If a is positive the parabola opens up and the range is y >= k. If a is negative it opens down and the range is y <= k.

## Watch Out

Cutting at x = 0 out of habit. That works only when the vertex sits on the y-axis, as in x² or x² + 5. For (x − 4)², the inputs 3 and 5 are both positive and both give 1, so x >= 0 fixes nothing. Find the vertex first, every time, and cut at its x value h.

## Diagrams

![The graph of y = x² for x from −4 to 4, with the vertex marked.](./assets/diagrams/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse-picture-1.svg)

## Connections

- **Interactive lesson:** [Why a quadratic needs its domain cut to have an inverse on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md)
- **Next in unit:** [Finding the inverse of a quadratic on a cut domain](./finding-the-inverse-of-a-quadratic-on-a-cut-domain.md)
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Ruling out an inverse for a function that is not one-to-one
- **Builds on:** [Restricting a domain so an inverse exists](../../college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md) — Keeping half of the inputs so each output has one input
- **Builds on:** [The parabola and its parts](../../college-algebra/quadratic-functions/the-parabola-and-its-parts.md) — Using the parabola's mirror symmetry across its axis
- **Builds on:** [The vertex form f(x) = a(x - h)^2 + k](../../college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k.md) — Reading the vertex from vertex form, with h of opposite sign to the one shown
- **Comes back in:** [Finding the inverse of a quadratic on a cut domain](../../college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain.md) — Carrying the cut domain into the swap
