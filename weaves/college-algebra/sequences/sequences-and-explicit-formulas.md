---
id: 4b337f18-8f8e-5b4a-ab1b-468a5bfae32e
slug: sequences-and-explicit-formulas
title: Sequences and explicit formulas
summary: 'A **sequence** is a list of numbers in a fixed order: 3, 5, 7, 9, … Each number is a **term**,
  and its place in the list is its position: the 1st term is 3, the 2nd is 5.'
extractiveSummary: 'A **sequence** is a list of numbers in a fixed order: 3, 5, 7, 9, … Each number is
  a **term**, and its place in the list is its position: the 1st term is 3, the 2nd is 5.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - sequences
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- sequences
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/sequences/recursive-formulas
  - college-algebra/sequences/arithmetic-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Sequences and explicit formulas

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Sequences on [Quarry School](https://quarry.school/courses/college-algebra/sequences/sequences-and-explicit-formulas/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/sequences-and-explicit-formulas.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **sequence** is a list of numbers in a fixed order: 3, 5, 7, 9, … Each number is a **term**, and its place in the list is its position: the 1st term is 3, the 2nd is 5. We write a_{n} for the term at position n, so here a_{1} = 3 and a_{4} = 9. In this unit every sequence starts at position n = 1. The n in n!, in the factorial lesson, is the number being multiplied down, not a position, and 0! is defined too. An **explicit formula** gives a_{n} straight from n: a_{n} = 2n + 1 produces 3, 5, 7, 9 at n = 1, 2, 3, 4. It is like the house numbers on one side of a street: once you know the pattern, you can say the number on the 40th house without walking past the first 39.

## Core Rule

A sequence is a function whose domain is the positive integers 1, 2, 3, … (an infinite sequence) or the first k of them (a finite sequence with k terms). a_{n} is the term at position n. An explicit formula gives a_{n} from n alone.

## Key Steps

1. Read the formula and the positions asked for. Positions start at n = 1.
2. To list terms, put the positions into the formula one at a time, beginning with n = 1.
3. To find one term, put its position in for n.
4. To ask whether a number is a term, set the formula equal to that number and solve for n. The number is a term only if n comes out as one of the sequence's positions.

## Watch Out

Reading a_{n} as a times n. The small n is a label for the position and is not a factor. For a_{n} = 2n + 1, a_{3} means the 3rd term, 2 · 3 + 1 = 7; it does not mean 3 times a.

## Diagrams

![A table of the inputs n and the outputs a_(n): 1 gives 0, 2 gives 3, 3 gives 8, 4 gives 15 and 5 gives 24.](./assets/diagrams/sequences-and-explicit-formulas-picture-1.svg)

## Connections

- **Interactive lesson:** [Sequences and explicit formulas on Quarry School](https://quarry.school/courses/college-algebra/sequences/sequences-and-explicit-formulas/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/sequences-and-explicit-formulas.md)
- **Next in unit:** [Recursive formulas](./recursive-formulas.md)
- **Comes back in:** [Recursive formulas](../../college-algebra/sequences/recursive-formulas.md) — Using indexed sequence terms while changing the rule to depend on an earlier term
- **Comes back in:** [Arithmetic sequences](../../college-algebra/sequences/arithmetic-sequences.md) — Finding a term by putting its position in the explicit formula
