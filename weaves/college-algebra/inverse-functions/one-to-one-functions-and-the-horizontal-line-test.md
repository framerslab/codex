---
id: 6f515bbf-6e62-5f00-bca8-6f71bc84ce59
slug: one-to-one-functions-and-the-horizontal-line-test
title: One-to-one functions and the horizontal line test
summary: A function has an inverse function exactly when it is one-to-one, meaning different inputs always
  give different outputs.
extractiveSummary: A function has an inverse function exactly when it is one-to-one, meaning different
  inputs always give different outputs.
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
  - college-algebra/inverse-functions/checking-that-two-functions-are-inverses
  - college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/domain-and-range-trade-places
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  - college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
  - trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# One-to-one functions and the horizontal line test

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md).

## The Idea

A function has an inverse function exactly when it is one-to-one, meaning different inputs always give different outputs.

## The Rule

- One-to-one: f(a) = f(b) happens only when a = b.
- A function has an inverse function exactly when it is one-to-one.
- Horizontal line test: a function is one-to-one exactly when no horizontal line meets its graph at more than one point.

## How It Works

1. Ask: do any two different inputs share an output?
2. In a table or a list of pairs, an output under two different inputs means it is not one-to-one. To say yes, the check must cover every input; a sample table is not enough.
3. On a graph, slide a horizontal line from bottom to top. If at some height it meets the graph twice or more, it is not one-to-one. If every horizontal line meets it at most once, it is one-to-one.
4. To show it is not one-to-one, write two different inputs and their shared output. For f(x) = x² − 3, that is f(−2) = 1 and f(2) = 1.
5. A one-to-one function has an inverse function; one that is not one-to-one does not.

## Worked Example

**Question:** Is f(x) = x² − 3 one-to-one? Does it have an inverse function?

1. The horizontal line at height 1 meets the graph at (−2, 1) and (2, 1).
2. f(−2) = (−2)² − 3 = 1 and f(2) = 2² − 3 = 1
3. Two different inputs, −2 and 2, share the output 1.

**Answer:** f is not one-to-one, because f(−2) = 1 and f(2) = 1, so it has no inverse function.

## Watch Out

Using the wrong line. Say the question aloud first: one input with two outputs calls for a vertical line, which tests for a function. Two inputs sharing an output calls for a horizontal line, which tests whether the function is one-to-one. y = x² passes the first and fails the second.

## Quick Check

**Check:** In a table, the outputs 5, 8, 5 sit under the inputs 1, 2, 3. Is the function one-to-one?

- No
- Yes

**Answer:** No

**Why:** The inputs 1 and 3 share the output 5, so it is not one-to-one.

## Spoken Summary

To run a function backward, every output must come from just one input. Picture a coat check where two coats got ticket seven. The clerk holding a seven cannot know which coat to bring. A function where every output belongs to one input is called one-to-one. On a graph, slide a ruler held flat up the page. If it ever touches the graph in two places at once, the function is not one-to-one. For x squared minus three, the line at height one meets it at x equals negative two and at x equals two, so it has no inverse.

## Diagrams

![The graph of y = x² for x from −3 to 3.](./assets/diagrams/one-to-one-functions-and-the-horizontal-line-test-picture-1.svg)

## Connections

- **Interactive lesson:** [One-to-one functions and the horizontal line test on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md)
- **Previous in unit:** [Checking that two functions are inverses](./checking-that-two-functions-are-inverses.md)
- **Next in unit:** [Domain and range trade places](./domain-and-range-trade-places.md)
- **Builds on:** [Undoing a function, and what f^-1 means](../../college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md) — Seeing that a shared output would give the inverse two answers
- **Comes back in:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Confirming the function is one-to-one so its inverse exists
- **Comes back in:** [Reading an inverse from a table and from a graph](../../college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md) — Checking one-to-one with the horizontal line test first
- **Comes back in:** [Restricting a domain so an inverse exists](../../college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md) — Choosing a piece of the domain that passes the horizontal line test
- **Comes back in:** [Why a quadratic needs its domain cut to have an inverse](../../college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md) — Ruling out an inverse for a function that is not one-to-one
- **Comes back in:** [Inverses of other polynomials](../../college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials.md) — Showing the cubic is one-to-one with the horizontal line test
- **Comes back in:** [Why a trig function needs its domain cut before it can have an inverse](../../trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md) — Using the horizontal line test to decide whether an inverse exists
