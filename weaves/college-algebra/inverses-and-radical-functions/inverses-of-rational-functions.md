---
id: 01ff87ab-c015-5ca8-8c1c-a83e3d3c3010
slug: inverses-of-rational-functions
title: Inverses of rational functions
summary: A rational function is a fraction whose top and bottom are polynomials.
extractiveSummary: A rational function is a fraction whose top and bottom are polynomials.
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
  - college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  - college-algebra/rational-functions/the-domain-of-a-rational-function
  - college-algebra/inverse-functions/domain-and-range-trade-places
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other
  - college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Inverses of rational functions

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/inverses-of-rational-functions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A rational function is a fraction whose top and bottom are polynomials. This lesson works with the kind [[ax + b|cx + d]] that has x in the bottom and does not cancel down to a constant, such as [[2x + 1|x − 3]]. Picture a machine that uses your number twice, once upstairs and once downstairs, then divides. To run it backward you swap x and y and solve for y, as you did before. The new problem: after the swap, y sits in two places. It is like one pair of socks left in two drawers. Bring them into one drawer first. Here that means: move every term with y to one side, pull y out as a common factor, then divide. The machine has one number it cannot take in and one number it never gives out. The inverse function trades those two numbers.

## Core Rule

For f(x) = [[ax + b|cx + d]] with c ≠ 0 and ad − bc ≠ 0, swap and solve gives f⁻¹(x) = [[−dx + b|cx − a]]. Domain of f: x ≠ −[[d|c]]. Range of f: y ≠ [[a|c]]. Domain of f⁻¹ = range of f. Range of f⁻¹ = domain of f.

## Key Steps

1. Find the input f cannot take: set the bottom of f equal to 0 and solve. Leave that number out of the domain of f.
2. Write y in place of f(x).
3. Swap x and y everywhere.
4. Multiply both sides by the whole bottom, written in brackets, so the fraction disappears.
5. Distribute to remove the brackets.

## Watch Out

After the fraction is cleared, y sits in two terms on opposite sides, as in xy − 3x = 2y + 1. The common mistake is to divide right away and write y = [[2y + 3x + 1|x]]. That is not solved, because y is still on the right. Gather every y term on one side first, factor y out, and only then divide.

## Diagrams

![The graph of y = 7/(x − 3) + 2 for x from −7 to 13, with the asymptotes marked.](./assets/diagrams/inverses-of-rational-functions-picture-1.svg)

## Connections

- **Interactive lesson:** [Inverses of rational functions on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/inverses-of-rational-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md)
- **Previous in unit:** [Radical functions and their domains](./radical-functions-and-their-domains.md)
- **Next in unit:** [A function and its inverse undo each other](./a-function-and-its-inverse-undo-each-other.md)
- **Builds on:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Swapping x and y and solving for y
- **Builds on:** [The domain of a rational function](../../college-algebra/rational-functions/the-domain-of-a-rational-function.md) — Excluding the input that makes the bottom zero
- **Builds on:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Trading domain and range for the inverse
- **Comes back in:** [Solving a formula for one variable](../../college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable.md) — Gathering every term with the variable on one side and factoring it out
