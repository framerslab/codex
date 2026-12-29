---
id: 49608496-a63e-5147-b0e9-dec009ac80f0
slug: horizontal-and-slant-asymptotes
title: Horizontal and slant asymptotes
summary: Picture a tug of war between the top and the bottom of the fraction while x grows huge.
extractiveSummary: Picture a tug of war between the top and the bottom of the fraction while x grows huge.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - rational-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- rational-functions
relationships:
  prerequisites: &id001
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  - college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term
  - college-algebra/dividing-polynomials/polynomial-long-division
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/intercepts-of-a-rational-function
  - college-algebra/rational-functions/graphing-a-rational-function-from-its-features
  - trigonometry/inverse-trigonometric-functions/the-inverse-tangent
  - calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Horizontal and slant asymptotes

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/horizontal-and-slant-asymptotes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/horizontal-and-slant-asymptotes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a tug of war between the top and the bottom of the fraction while x grows huge. Each side's strength is its highest power of x. If the bottom is stronger, the fraction shrinks toward 0. If the two are equally strong, neither wins, and the outputs settle at one steady number. That steady height is a flat line the graph leans toward far to the left and far to the right: a horizontal asymptote. If the top is stronger by exactly one power, the graph keeps rising or falling, but it leans toward a tilted straight line: a slant asymptote. You can find either line from the formula alone, without plotting a single point.

## Core Rule

For a top that is not the constant 0, compare the degree of the top with the degree of the bottom. Top degree < bottom degree: horizontal asymptote y = 0. Degrees equal: horizontal asymptote y = [[leading coefficient of the top|leading coefficient of the bottom]]. Top degree = bottom degree + 1: no horizontal asymptote, and the slant asymptote is y = the quotient of top ÷ bottom with the remainder dropped. Top degree bigger by 2 or more: neither.

## Key Steps

1. Find the degree of the top and the degree of the bottom: the highest power of x in each. Write both numbers down. A top that is the constant 0 has no degree: that function is 0 wherever it is defined.
2. If the top's degree is smaller, the horizontal asymptote is y = 0. Stop.
3. If the degrees are equal, divide the leading coefficient of the top by the leading coefficient of the bottom, keeping both signs. That number is the height of the horizontal asymptote. Stop.
4. If the top's degree is exactly one more, divide the top by the bottom with polynomial division. The quotient, without the remainder, is the slant asymptote.
5. If the top's degree is two or more above the bottom's, report that there is no horizontal asymptote and no slant asymptote.

## Watch Out

Dividing the leading coefficients without first comparing the degrees. The ratio of leading coefficients is the horizontal asymptote only when the two degrees are equal. For [[3x + 1|x² − 4]] the tempting answer y = 3 is wrong: the bottom is stronger, so the answer is y = 0. Write the two degrees down before you touch the coefficients.

## Diagrams

![The graph of y = 3/(x − 1) + 2 for x from −8 to 10, with the asymptotes marked.](./assets/diagrams/horizontal-and-slant-asymptotes-picture-1.svg)

## Connections

- **Interactive lesson:** [Horizontal and slant asymptotes on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/horizontal-and-slant-asymptotes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/horizontal-and-slant-asymptotes.md)
- **Previous in unit:** [Vertical asymptotes and holes](./vertical-asymptotes-and-holes.md)
- **Next in unit:** [Intercepts of a rational function](./intercepts-of-a-rational-function.md)
- **Builds on:** [The reciprocal function and arrow notation](../../college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation.md) — Using that 1/x goes to 0 for huge x
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Finding the degree of the top and of the bottom
- **Builds on:** [End behavior of a polynomial comes from its leading term](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md) — Letting the leading terms decide behavior far from zero
- **Builds on:** [Polynomial long division](../../college-algebra/dividing-polynomials/polynomial-long-division.md) — Dividing top by bottom to find the slant line
- **Comes back in:** [Graphing a rational function from its features](../../college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md) — Drawing the asymptotes first
- **Comes back in:** [The inverse tangent](../../trigonometry/inverse-trigonometric-functions/the-inverse-tangent.md) — Reading levels the outputs approach as horizontal asymptotes
- **Comes back in:** [Infinite limits and asymptotes](../../calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity.md) — Using end behavior and dominant terms to locate horizontal asymptotes.
