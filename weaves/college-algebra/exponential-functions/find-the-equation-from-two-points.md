---
id: 45cfbbc2-5f50-50f1-8311-dbf95df66d88
slug: find-the-equation-from-two-points
title: Find the equation from two points
summary: 'Two points with different inputs, and different nonzero outputs of the same sign, fix one exponential
  y = a · b^{x}: their ratio gives a power of b, and either point then gives a.'
extractiveSummary: 'Two points with different inputs, and different nonzero outputs of the same sign,
  fix one exponential y = a · b^{x}: their ratio gives a power of b, and either point then gives a.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-functions
tags:
- college-algebra
- exponential-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  - college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-functions/compound-interest
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Find the equation from two points

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/find-the-equation-from-two-points/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/find-the-equation-from-two-points.md).

## The Idea

Two points with different inputs, and different nonzero outputs of the same sign, fix one exponential y = a · b^{x}: their ratio gives a power of b, and either point then gives a.

## The Rule

- For x_{1} < x_{2}, with outputs that are not 0, share one sign and differ, exactly one exponential y = a · b^{x} passes through both.
- b is the positive number with b^{x_{2} − x_{1}} = [[y_{2}|y_{1}]].
- a = [[y_{1}|b^{x_{1}}]].

## How It Works

1. Check the points: different inputs, smaller first, and outputs that are not 0, share one sign and differ.
2. Divide the later output by the earlier one.
3. That ratio is b^{d}, where d = x_{2} − x_{1}: raise it to the power [[1|d]], which for a whole d is the positive d-th root.
4. Put either point into y = a · b^{x} and solve for a.
5. Check the other point in your formula.

## Worked Example

**Question:** An exponential function passes through (2, 12) and (5, 96). Find f(x) = a · b^{x}.

1. [[96|12]] = 8, and 5 − 2 = 3, so b³ = 8.
2. b = ∛8 = 2.
3. 12 = a · 2² = 4a, so a = 3.
4. Check: 3 · 2⁵ = 96.

**Answer:** f(x) = 3 · 2^{x}

## Watch Out

Dividing the ratio by the number of steps instead of taking a root. If b³ = 8, then b = 2, not [[8|3]].

## Quick Check

**Check:** An exponential passes through (0, 5) and (2, 45). What is b?

- 3
- 9
- 4.5
- 20

**Answer:** 3

**Why:** [[45|5]] = 9 = b², and the positive root is 3.

## Spoken Summary

A plant is five centimeters tall when you start watching and forty-five centimeters two weeks later, and it grows exponentially. That is enough to rebuild its function. Divide the later output by the earlier one: that ratio is what the steps between them multiplied by, so a root finds one step's factor. Then either point gives the starting amount. For the points two, twelve and five, ninety-six, the output ratio is eight, and the inputs are three steps apart, so take the cube root of eight, keeping the positive value: b is two, and a is three.

## Diagrams

![The graph of y = 3·2^x for x from −1 to 6.](./assets/diagrams/find-the-equation-from-two-points-picture-1.svg)

## Connections

- **Interactive lesson:** [Find the equation from two points on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/find-the-equation-from-two-points/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/find-the-equation-from-two-points.md)
- **Previous in unit:** [Growth and decay by a percent](./growth-and-decay-by-a-percent.md)
- **Next in unit:** [Compound interest](./compound-interest.md)
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Reading the starting amount as the output at input 0
- **Builds on:** [Linear growth adds, exponential growth multiplies](../../college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md) — Comparing outputs by their ratio to find the factor
- **Builds on:** [Inverses of other polynomials](../../college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials.md) — Undoing a cube with a cube root
