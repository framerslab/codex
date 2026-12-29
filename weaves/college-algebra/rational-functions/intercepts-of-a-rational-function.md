---
id: 3b6c53d6-6af7-5f0e-bf16-4ea4691e2d32
slug: intercepts-of-a-rational-function
title: Intercepts of a rational function
summary: Picture a map with two straight roads.
extractiveSummary: Picture a map with two straight roads.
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
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
  - college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial
  - college-algebra/rational-functions/the-domain-of-a-rational-function
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/graphing-a-rational-function-from-its-features
  - college-algebra/rational-functions/writing-a-rational-function-from-its-graph
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Intercepts of a rational function

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/intercepts-of-a-rational-function/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/intercepts-of-a-rational-function.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a map with two straight roads. One runs left to right: the x-axis. One runs up and down: the y-axis. The graph of a function is a hiking trail drawn on that map. An intercept is a spot where the trail meets a road, crossing it or touching it. The y-intercept is where the trail meets the up and down road. Every spot on that road has x equal to 0, so you find it by putting 0 in for x. An x-intercept is where the trail meets the left to right road. Every spot on that road has height 0, so you ask which inputs make the fraction equal 0. Those are the inputs that make the top 0, as long as the bottom is not 0 there too.

## Core Rule

Let f(x) = [[p(x)|q(x)]] be a rational function, where p(x) is the top and q(x) is the bottom.

**y-intercept:** the point (0, f(0)), when q(0) ≠ 0. When q(0) = 0 there is no y-intercept.

**x-intercepts:** every point (a, 0) where p(a) = 0 and q(a) ≠ 0. A zero of the top that also makes the bottom 0 is never an x-intercept.

## Key Steps

1. Factor the top and the bottom. Use the original bottom to list the domain: every x except the ones that make the bottom 0.
2. For the y-intercept, ask whether 0 is in the domain. If it is, compute f(0) and write the point (0, f(0)). If it is not, write: no y-intercept.
3. For the x-intercepts, set the top equal to 0 and solve. These answers are the candidates.
4. Test each candidate in the original bottom. Cross out any candidate that makes the bottom 0.
5. Write each surviving candidate a as the point (a, 0).

## Watch Out

Keeping a zero of the top that also makes the bottom zero. For f(x) = [[x² − 1|x − 1]], the top is 0 at x = 1 and at x = −1. But x = 1 makes the bottom 0 too, so f(1) is 0 ÷ 0, which is undefined. The graph has a hole at (1, 2) there, and the only x-intercept is (−1, 0). Test every candidate in the original bottom before you call it an intercept.

## Diagrams

![The graph of y = −3/(x + 1) + 1 for x from −7 to 7, with the asymptotes marked.](./assets/diagrams/intercepts-of-a-rational-function-picture-1.svg)

## Connections

- **Interactive lesson:** [Intercepts of a rational function on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/intercepts-of-a-rational-function/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/intercepts-of-a-rational-function.md)
- **Previous in unit:** [Horizontal and slant asymptotes](./horizontal-and-slant-asymptotes.md)
- **Next in unit:** [Graphing a rational function from its features](./graphing-a-rational-function-from-its-features.md)
- **Builds on:** [Intercepts of a polynomial](../../college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial.md) — Finding the y-intercept by putting 0 in for x
- **Builds on:** [The domain of a rational function](../../college-algebra/rational-functions/the-domain-of-a-rational-function.md) — Listing the domain from the original bottom
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Telling a hole from an x-intercept
- **Comes back in:** [Graphing a rational function from its features](../../college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md) — Plotting the intercepts
- **Comes back in:** [Writing a rational function from its graph](../../college-algebra/rational-functions/writing-a-rational-function-from-its-graph.md) — Turning an x-intercept into a factor of the top
