---
id: a986a997-b39d-5184-90ca-0dd878736717
slug: the-logarithmic-function-its-domain-and-its-graph
title: The logarithmic function, its domain and its graph
summary: 'The rule f(x) = log_{b} x is a function: each positive input has one logarithm.'
extractiveSummary: 'The rule f(x) = log_{b} x is a function: each positive input has one logarithm.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - logarithmic-functions
tags:
- college-algebra
- distilled-summary
- logarithmic-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/properties-of-logarithms/the-power-rule
  - college-algebra/properties-of-logarithms/expanding-and-condensing
  - college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms
  - college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# The logarithmic function, its domain and its graph

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Logarithmic functions on [Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The rule f(x) = log_{b} x is a function: each positive input has one logarithm. Its graph is the graph of y = b^{x} flipped across the line y = x, because the logarithm undoes the power: every point (a, c) of y = b^{x} becomes the point (c, a) of y = log_{b} x. Picture a road map and the same map held up to a mirror placed along y = x: every landmark moves to the swapped position. So the exponential graph's horizontal asymptote y = 0 becomes the vertical asymptote x = 0, its y-intercept (0, 1) becomes the x-intercept (1, 0), and its range of positive numbers becomes the logarithm's domain, x > 0.

## Core Rule

For b > 0 and b ≠ 1, f(x) = log_{b} x has domain x > 0, range all real numbers, x-intercept (1, 0) and vertical asymptote x = 0. For b > 1 it rises from left to right; for 0 < b < 1 it falls. The domain of log_{b} (g(x)) is the set of x with g(x) > 0.

## Key Steps

1. Find the domain: set the inside of the logarithm greater than 0 and solve.
2. For a linear inside with a nonzero slope, such as x − h or a − x, mark the vertical asymptote where the inside equals 0: as x moves toward that line from the domain side, the inside shrinks to 0 through positive values and the logarithm grows without bound in size.
3. Mark the point where the inside equals 1 (the logarithm there is 0, so the output is whatever is added after the logarithm) and the point where the inside equals b (the logarithm there is 1).
4. For log_{b} (x − h) with b > 1, draw the curve rising steeply immediately to the right of the asymptote and flattening as x grows; with 0 < b < 1 it falls instead. When the inside is a − x, the curve is the mirror image across the asymptote, so each direction reverses.

## Watch Out

Taking the domain as x > 0 for every logarithm. The condition is on the inside: log (x + 4) is defined for x > −4, and log (5 − x) for x < 5.

## Diagrams

![The graph of y = log₂ x for x from −4 to 8, solid, beside y = 2^x, dashed.](./assets/diagrams/the-logarithmic-function-its-domain-and-its-graph-picture-1.svg)

## Connections

- **Interactive lesson:** [The logarithmic function, its domain and its graph on Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md)
- **Previous in unit:** [Common and natural logarithms](./common-and-natural-logarithms.md)
- **Builds on:** [Reading an inverse from a table and from a graph](../../college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md) — Swapping the coordinates of each point to graph the inverse
- **Builds on:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Using log_{b} (b^{y}) = y to show every real number is a logarithm
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Marking a vertical asymptote that the graph approaches but never touches
- **Comes back in:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Requiring a positive input for the logarithm
- **Comes back in:** [Expanding and condensing](../../college-algebra/properties-of-logarithms/expanding-and-condensing.md) — Stating where every logarithm's input is positive
- **Comes back in:** [Solve a logarithmic equation](../../college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation.md) — Checking that every logarithm's input is positive
- **Comes back in:** [Exponential inequalities with logarithms](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms.md) — Using that the logarithm with base above 1 is increasing
- **Comes back in:** [Logarithmic inequalities](../../college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md) — Requiring every logarithm's input to be positive
