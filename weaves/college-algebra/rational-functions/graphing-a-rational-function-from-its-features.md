---
id: 709fe32c-d6c6-5111-b7d1-650d4977ef67
slug: graphing-a-rational-function-from-its-features
title: Graphing a rational function from its features
summary: Think of drawing a road on a map before you have driven it.
extractiveSummary: Think of drawing a road on a map before you have driven it.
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
  - college-algebra/rational-functions/intercepts-of-a-rational-function
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/writing-a-rational-function-from-its-graph
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Graphing a rational function from its features

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/graphing-a-rational-function-from-its-features/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of drawing a road on a map before you have driven it. First you mark what you already know. Dashed fences the road can never cross, or must run beside: those are the asymptotes. Pins the road must pass through: those are the intercepts. One missing paving stone: that is a hole. Then, in each stretch between fences and pins, you send one scout to report whether the road is north or south of the main street, which is the x-axis. That scout is a test point. With fences, pins, the missing stone and one scout per stretch on the map, you can sketch the road's shape, adding a point or two wherever you need to see a turn, and you draw it last.

## Core Rule

For a top that is not the constant 0, split the x-axis at every x-intercept, every vertical asymptote and every hole. On each interval between neighboring split points, f(x) keeps one sign, so one test point tells whether the graph is above or below the x-axis there. The sketch is: dashed asymptotes, plotted intercepts, an open circle at each hole, one test point per interval, then smooth branches that never cross a vertical asymptote and, at the far left and far right, level toward the horizontal asymptote or slant asymptote. When the top's degree is two or more above the bottom's, there is neither, and the far ends follow the polynomial quotient that division gives.

## Key Steps

1. Factor the top and the bottom completely. Set the original bottom equal to 0 to find the inputs to throw out, and write the domain.
2. Cancel any factor the top and bottom share. Each canceled factor (x − a) with no copy of it left in the bottom marks a hole at x = a: plug a into the simplified formula to get the hole's height, and plan an open circle there.
3. Set the simplified bottom equal to 0. Each solution is a vertical asymptote. Draw a dashed vertical line at each one.
4. Compare the degrees of top and bottom to get the horizontal asymptote, or divide when the top's degree is one more to get the slant asymptote. Draw it dashed.
5. Find the intercepts: f(0) for the y-intercept when 0 is in the domain, and for the x-intercepts the zeros of the simplified top where the original bottom is not 0. Plot them.

## Watch Out

The most common mistake is to plot a handful of points and join them all in one stroke, straight through a vertical asymptote. The function has no output at a vertical asymptote, so no part of the curve may pass through that dashed line. Draw every asymptote first, lift the pencil at each vertical one, and let the test point on each side decide whether that side climbs or dives.

## Diagrams

![The graph of y = −6/(x + 1) + 2 for x from −9 to 7, with the asymptotes marked.](./assets/diagrams/graphing-a-rational-function-from-its-features-picture-1.svg)

## Connections

- **Interactive lesson:** [Graphing a rational function from its features on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/graphing-a-rational-function-from-its-features/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md)
- **Previous in unit:** [Intercepts of a rational function](./intercepts-of-a-rational-function.md)
- **Next in unit:** [Writing a rational function from its graph](./writing-a-rational-function-from-its-graph.md)
- **Builds on:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Drawing the asymptotes first
- **Builds on:** [Intercepts of a rational function](../../college-algebra/rational-functions/intercepts-of-a-rational-function.md) — Plotting the intercepts
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Marking a hole where a canceled factor leaves no copy in the bottom
- **Builds on:** [Sketching a polynomial from its features](../../college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md) — Testing one point per interval because the sign holds between split points
