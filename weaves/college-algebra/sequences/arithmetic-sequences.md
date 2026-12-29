---
id: 68c2aa25-b1e6-51be-a1b6-7aa5ace1ddb6
slug: arithmetic-sequences
title: Arithmetic sequences
summary: In an **arithmetic sequence** each term is the one before plus the same number.
extractiveSummary: In an **arithmetic sequence** each term is the one before plus the same number.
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
  prerequisites: &id001
  - college-algebra/sequences/factorial-notation
  - college-algebra/sequences/recursive-formulas
  - college-algebra/sequences/sequences-and-explicit-formulas
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/sequences/geometric-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Arithmetic sequences

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Sequences on [Quarry School](https://quarry.school/courses/college-algebra/sequences/arithmetic-sequences/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/arithmetic-sequences.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In an **arithmetic sequence** each term is the one before plus the same number. That number is the **common difference**, d. In 5, 8, 11, 14, … every term is 3 more than the term before, so d = 3. The common difference can be negative, as in 20, 16, 12, 8, … with d = −4, and then the terms fall. It is like a staircase where each step rises the same amount above the one before: knowing the height of the first step and the rise from one step to the next tells you how high any step is.

## Core Rule

A sequence is arithmetic when a_{n} − a_{n−1} = d, the same number, at every position n ≥ 2 of the sequence. Then a_{n} = a_{1} + (n − 1)d for every position n.

## Key Steps

1. With at least two terms shown, subtract consecutive terms to find d, and check that every difference shown is the same; a single term alone fits every d.
2. Write a_{n} = a_{1} + (n − 1)d with the first term and d.
3. To find a term, put its position in for n.
4. To find where a term sits when d ≠ 0, set the formula equal to the term and solve for n; the term is in the sequence only if n is one of its positions.
5. To count the terms of a finite sequence with d ≠ 0, find the position of its last term in that way: when positions start at 1, that position is the number of terms. When d = 0 every term is the same, so a term's value does not single out a position.

## Watch Out

Adding d a full n times. From the 1st term to the nth there are n − 1 steps, so a_{n} = a_{1} + (n − 1)d. The expression a_{1} + nd goes one step too far: it is the value of the pattern at position n + 1. For the arithmetic sequence 5, 8, 11, …, 5 + 4 · 3 = 17 is a_{5}, while a_{4} = 5 + 3 · 3 = 14.

## Diagrams

![A table of the inputs n and the outputs a_(n): 1 gives 5, 2 gives 8, 3 gives 11, 4 gives 14 and 5 gives 17.](./assets/diagrams/arithmetic-sequences-picture-1.svg)

## Connections

- **Interactive lesson:** [Arithmetic sequences on Quarry School](https://quarry.school/courses/college-algebra/sequences/arithmetic-sequences/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/arithmetic-sequences.md)
- **Previous in unit:** [Factorial notation](./factorial-notation.md)
- **Next in unit:** [Geometric sequences](./geometric-sequences.md)
- **Builds on:** [Recursive formulas](../../college-algebra/sequences/recursive-formulas.md) — Building each term from the term before it
- **Builds on:** [Sequences and explicit formulas](../../college-algebra/sequences/sequences-and-explicit-formulas.md) — Finding a term by putting its position in the explicit formula
- **Comes back in:** [Geometric sequences](../../college-algebra/sequences/geometric-sequences.md) — Telling a common ratio from a common difference
