---
id: 6da6f41c-3235-577c-8edc-d5c914c31680
slug: undoing-a-function-and-what-f-1-means
title: Undoing a function, and what f^-1 means
summary: When f has an inverse function, f^{−1} takes each output of f back to the input it came from,
  so f(a) = b means f^{−1}(b) = a.
extractiveSummary: When f has an inverse function, f^{−1} takes each output of f back to the input it
  came from, so f(a) = b means f^{−1}(b) = a.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/checking-that-two-functions-are-inverses
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/domain-and-range-trade-places
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Undoing a function, and what f^-1 means

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md).

## The Idea

When f has an inverse function, f^{−1} takes each output of f back to the input it came from, so f(a) = b means f^{−1}(b) = a.

## The Rule

- When f has an inverse function and f(a) = b, then f^{−1}(b) = a.
- The −1 is part of the name, not a power: f^{−1}(x) does not mean [[1|f(x)]].

## How It Works

1. Read f^{−1}(b) as a question: b came out of f, so which input went in?
2. Rewrite it as f(?) = b. The number inside f^{−1}( ) is an output of f.
3. Find that input. In a table, find b in the output row and read the input above it. With a formula, set the formula equal to b and solve for x.
4. Write the answer as f^{−1}(b) = the input you found.
5. Check by going forward: put your answer into f, and confirm that b comes out.

## Worked Example

**Question:** The table of a function f has f(3) = 7 and f(7) = 10. Every number in its output row is different, and 7 appears there once. Find f^{−1}(7). Show that it is not f(7) and not [[1|f(7)]].

1. f^{−1}(7) asks: 7 came out of f, so which input went in? That is f(?) = 7.
2. All the outputs in the table are different, so f has an inverse function. 7 appears once, under the input 3, so f(3) = 7.
3. So f^{−1}(7) = 3.
4. f(7) uses 7 as an input: f(7) = 10, a different question.
5. [[1|f(7)]] = [[1|10]], a reciprocal, not the inverse.

**Answer:** f^{−1}(7) = 3, while f(7) = 10 and [[1|f(7)]] = [[1|10]].

## Watch Out

Reading f^{−1}(x) as [[1|f(x)]]. On the name of a function, −1 means inverse, not 1 over. With −1 outside brackets, [f(x)]^{−1} does mean [[1|f(x)]]. Say f inverse out loud, and turn f^{−1}(b) into f(?) = b.

## Quick Check

**Check:** f has an inverse function, and f(2) = 9. What is f^{−1}(9)?

- 2
- 9
- [[1|9]]
- [[1|2]]

**Answer:** 2

**Why:** f(2) = 9 says the output 9 came from the input 2, so f^{−1}(9) = 2.

## Spoken Summary

Think of a coat check. You hand over your coat and get a ticket. That is a function: coat in, ticket out. At the end of the night you run it backward: ticket in, coat out. When each ticket matches one coat, that backward process is the inverse function. If f turns three into seven, f inverse turns seven back into three. The small negative one in its name is a tag that means run backward. It is not a power, and it does not mean one over f. To find f inverse of b, ask which input made the output b.

## Diagrams

![A mapping diagram: 1 goes to 5, 2 goes to 9, 3 goes to 7, 4 goes to 2 and 7 goes to 10. It is a function.](./assets/diagrams/undoing-a-function-and-what-f-1-means-picture-1.svg)

## Connections

- **Interactive lesson:** [Undoing a function, and what f^-1 means on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md)
- **Next in unit:** [Checking that two functions are inverses](./checking-that-two-functions-are-inverses.md)
- **Comes back in:** [Checking that two functions are inverses](../../college-algebra/inverse-functions/checking-that-two-functions-are-inverses.md) — Using that an inverse sends each output back to its input
- **Comes back in:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Seeing that a shared output would give the inverse two answers
- **Comes back in:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Reading f(a) = b and f inverse of b = a as the same fact
- **Comes back in:** [Reading an inverse from a table and from a graph](../../college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md) — Turning each pair of f around for the inverse
- **Comes back in:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Running a function backward from an output to its input
