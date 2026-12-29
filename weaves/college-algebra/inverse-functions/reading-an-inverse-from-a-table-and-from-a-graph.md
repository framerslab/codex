---
id: 2f5219bd-608f-5ce8-ba7e-4a6b3ea3a571
slug: reading-an-inverse-from-a-table-and-from-a-graph
title: Reading an inverse from a table and from a graph
summary: For a one-to-one function, trade the two rows of its table to get the inverse's table, and swap
  each point (a, b) to (b, a) to get the inverse's graph.
extractiveSummary: For a one-to-one function, trade the two rows of its table to get the inverse's table,
  and swap each point (a, b) to (b, a) to get the inverse's graph.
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
  - college-algebra/inverse-functions/domain-and-range-trade-places
  - college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  - college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Reading an inverse from a table and from a graph

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md).

## The Idea

For a one-to-one function, trade the two rows of its table to get the inverse's table, and swap each point (a, b) to (b, a) to get the inverse's graph.

## The Rule

- For a one-to-one f, the table of f^{−1} is the table of f with its two rows traded.
- For a one-to-one f, (a, b) is on the graph of f exactly when (b, a) is on the graph of f^{−1}.
- The graph of f^{−1} is the graph of f reflected across the line y = x.

## How It Works

1. Check whether two different inputs share an output, using a table that covers every input or the horizontal line test on a graph. If two do, stop: there is no inverse function. If none do, go on.
2. For one value, such as f^{−1}(7), find 7 in the output row; or start at 7 on the y-axis, go across to the graph, and read the matching input on the x-axis. If 7 is never an output of f, f^{−1}(7) has no value.
3. For the whole table of f^{−1}, trade the two rows. You may slide whole columns into order, but keep each input with its own output.
4. For the graph, reflect the whole graph of f across y = x, with the same spacing per unit on both axes. Swap several clear points (a, b) to (b, a) to guide you.
5. Check one value both ways: f^{−1}(b) = a must match f(a) = b.

## Worked Example

**Question:** A table of g has the columns −2 over 4, 0 over 1, 1 over −3, 3 over 7 and 6 over 0. Does g have an inverse? Find g^{−1}(7) and g^{−1}(0), and the point on the graph of g^{−1} that matches (3, 7).

1. The outputs 4, 1, −3, 7 and 0 are all different, so g is one-to-one.
2. Find 7 in the output row: the input above it is 3, so g^{−1}(7) = 3.
3. Find 0 in the output row: the input above it is 6, so g^{−1}(0) = 6.
4. Swap (3, 7) to get (7, 3).
5. The second table shows the rows traded, with whole columns moved to put the new inputs in order.

**Answer:** Yes, g has an inverse; g^{−1}(7) = 3, g^{−1}(0) = 6, and the point is (7, 3).

## Watch Out

Reading in the forward direction. For f^{−1}(5), the 5 is an output of f: look for it in the output row, or at height 5 on the y-axis. Starting at 5 in the input row, or at 5 on the x-axis, finds f(5), if f accepts 5. Ask first: f gave 5, so what went in?

## Quick Check

**Check:** f is one-to-one, and the point (2, 9) is on its graph. Which point must be on the graph of f^{−1}?

- (9, 2)
- (2, 9)
- (−2, −9)
- (2, [[1|9]])

**Answer:** (9, 2)

**Why:** f(2) = 9 means f^{−1}(9) = 2, so (9, 2) must be on the graph of f^{−1}.

## Spoken Summary

When a function is one-to-one, you can read its inverse from its table or graph. A table pairs each input with its output. Read it backward, from the output row to the input row, and you are reading the inverse. Trade the two rows, and you have the table of the inverse. A graph shows the same pairs as points. Swap the two numbers in each point, and you get a point on the graph of the inverse. That swap looks like a flip across the line y equals x. For the table of g, seven sits under three, so g inverse of seven is three.

## Diagrams

![The graph of y = 2x + 1 for x from −3 to 6, solid, beside y = 0.5x − 0.5, dashed.](./assets/diagrams/reading-an-inverse-from-a-table-and-from-a-graph-picture-1.svg)

## Connections

- **Interactive lesson:** [Reading an inverse from a table and from a graph on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md)
- **Previous in unit:** [Domain and range trade places](./domain-and-range-trade-places.md)
- **Next in unit:** [Restricting a domain so an inverse exists](./restricting-a-domain-so-an-inverse-exists.md)
- **Builds on:** [Undoing a function, and what f^-1 means](../../college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md) — Turning each pair of f around for the inverse
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Checking one-to-one with the horizontal line test first
- **Comes back in:** [A function and its inverse undo each other](../../college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md) — Reflecting the graph across y = x
- **Comes back in:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Swapping the coordinates of each point to graph the inverse
