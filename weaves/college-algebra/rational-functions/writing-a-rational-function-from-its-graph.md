---
id: f771be9e-380c-57af-8803-d9deece297da
slug: writing-a-rational-function-from-its-graph
title: Writing a rational function from its graph
summary: So far you were handed a formula and you drew its graph.
extractiveSummary: So far you were handed a formula and you drew its graph.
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
  - college-algebra/rational-functions/graphing-a-rational-function-from-its-features
  - college-algebra/rational-functions/intercepts-of-a-rational-function
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Writing a rational function from its graph

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/writing-a-rational-function-from-its-graph/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/writing-a-rational-function-from-its-graph.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

So far you were handed a formula and you drew its graph. This lesson runs the other way: you are handed the graph of a rational function and you write its formula. Think of tasting a soup and writing down the recipe. Each flavor you notice names one ingredient. On a graph, each feature names one piece of the formula. A place where the graph crosses the x-axis puts a piece on the top of the fraction. A vertical asymptote, the dashed wall the graph never touches, puts a piece on the bottom. A hole puts the same piece on both. The last question is how much: one number out in front, and one extra point on the graph tells you what it is.

## Core Rule

The first candidate formula, with the simplest factors, for a graph that crosses the x-axis at x = p and x = q, has vertical asymptotes at x = r and x = s, and has a hole at x = c is f(x) = a · [[(x − p)(x − q)(x − c)|(x − r)(x − s)(x − c)]] with a ≠ 0. With no hole, leave out both (x − c) factors. Find a by plugging in one more point of the graph that is not on the x-axis. If the graph goes the same way on both sides of a vertical asymptote, square that bottom factor, the simplest even power. If the graph touches the x-axis at an intercept and turns back, square that top factor. Check the candidate against the rest of the graph: a graph can call for higher powers or for factors with no real zero, such as x² + 1.

## Key Steps

1. Say what the question asks: build the fraction whose graph has exactly the features you see.
2. List the x-intercepts. For a crossing at x = p, write the factor (x − p) on the top, and for a touch that turns back, (x − p)². If there are no x-intercepts, try a top with no x in it, the simplest choice; the rest of the graph can still call for a factor with no real zero, such as x² + 1.
3. List the vertical asymptotes. For a wall at x = r, write the factor (x − r) on the bottom. If the graph goes the same way (both up or both down) on the two sides of the wall, write (x − r)² instead.
4. Look for a hole (an open circle). For a hole at x = c, write (x − c) on both the top and the bottom.
5. Put an unknown number a in front of the fraction.

## Watch Out

Stopping after the factors. [[x − 1|x + 2]] has the right crossing and the right wall, but its graph passes through (0, −[[1|2]]) and levels off at y = 1. The graph in the example passes through (0, −1) and levels off at y = 2. Always write a in front and use a point to find it, even when a turns out to be 1.

## Diagrams

![The graph of y = −9/(x + 1) + 3 for x from −10 to 8, with the asymptotes marked.](./assets/diagrams/writing-a-rational-function-from-its-graph-picture-1.svg)

## Connections

- **Interactive lesson:** [Writing a rational function from its graph on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/writing-a-rational-function-from-its-graph/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/writing-a-rational-function-from-its-graph.md)
- **Previous in unit:** [Graphing a rational function from its features](./graphing-a-rational-function-from-its-features.md)
- **Builds on:** [Intercepts of a rational function](../../college-algebra/rational-functions/intercepts-of-a-rational-function.md) — Turning an x-intercept into a factor of the top
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Turning a vertical asymptote into a factor of the bottom
- **Builds on:** [Writing a formula from a graph](../../college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md) — Finding the multiplier a from one more point
