---
id: a979fd06-5b96-540e-bbee-6844ba2cf195
slug: a-function-and-its-inverse-undo-each-other
title: A function and its inverse undo each other
summary: Think of a coat check.
extractiveSummary: Think of a coat check.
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
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
  - college-algebra/inverse-functions/checking-that-two-functions-are-inverses
  - college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  - trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# A function and its inverse undo each other

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a coat check. You hand over your coat and get a numbered ticket. Later you hand over the ticket and get your coat back. The two trades undo each other: coat to ticket and back to the same coat, or ticket to coat and back to the same ticket. A function and its inverse function behave the same way. Put a number into one, feed the result into the other, and you are holding the number you started with. This lesson shows how to test that with algebra, in both orders, and how it looks on a graph: the two curves are mirror images of each other across the slanted line y = x.

## Core Rule

Two functions f and g are inverses of each other exactly when g(f(x)) = x for every x in the domain of f, and f(g(x)) = x for every x in the domain of g. Then g = f⁻¹, the domain of g is the range of f, the range of g is the domain of f, and the point (a, b) is on the graph of f exactly when (b, a) is on the graph of g. The two graphs are mirror images across the line y = x.

## Key Steps

1. Write the domain beside each function, including any cut. The domains decide the last step of the check.
2. Build f(g(x)): copy the rule of f, and wherever f has x, write the whole rule of g in parentheses.
3. Tidy up. Squaring undoes a square root, cubing undoes a cube root, and opposite steps such as + 3 and − 3 cancel. The result must be exactly x, with nothing left over.
4. Build g(f(x)) the same way, with the whole rule of f inside g, and tidy up.
5. If a square root of a square appears, such as √{x²}, write it as |x| first. Then use the domain to decide whether |x| is x or −x.

## Watch Out

Checking one order only, or dropping the domain. With f(x) = x² on all real numbers and g(x) = √{x}, the order f(g(x)) = (√{x})² = x works, yet g(f(−3)) = √{9} = 3, not −3. Always work both orders, write √{x²} as |x|, and write the domain beside each result.

## Diagrams

![The graph of y = x² + 3 for x from 0 to 8, solid, beside y = √(x − 3), dashed.](./assets/diagrams/a-function-and-its-inverse-undo-each-other-picture-1.svg)

![The graph of y = x² + 3 for x from 0 to 8, solid, beside y = √(x − 3), dashed.](./assets/diagrams/a-function-and-its-inverse-undo-each-other-picture-2.svg)

## Connections

- **Interactive lesson:** [A function and its inverse undo each other on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md)
- **Previous in unit:** [Inverses of rational functions](./inverses-of-rational-functions.md)
- **Builds on:** [Checking that two functions are inverses](../../college-algebra/inverse-functions/checking-that-two-functions-are-inverses.md) — Composing both orders to check for x
- **Builds on:** [Reading an inverse from a table and from a graph](../../college-algebra/inverse-functions/reading-an-inverse-from-a-table-and-from-a-graph.md) — Reflecting the graph across y = x
- **Comes back in:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Using that a function and its inverse undo each other
- **Comes back in:** [A function and its inverse undo each other, with conditions](../../trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions.md) — Composing a function and its inverse, with each domain stated
