---
id: 7a02f874-b99f-52b9-8a9c-8ee5861c97f9
slug: factorial-notation
title: Factorial notation
summary: Many sequence formulas use products of counting numbers, and there is a short way to write them.
extractiveSummary: Many sequence formulas use products of counting numbers, and there is a short way to
  write them.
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
  - college-algebra/sequences/recursive-formulas
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/sequences/arithmetic-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Factorial notation

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Sequences on [Quarry School](https://quarry.school/courses/college-algebra/sequences/factorial-notation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/factorial-notation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Many sequence formulas use products of counting numbers, and there is a short way to write them. For a positive integer n, **n factorial**, written n!, is the product of the integers from n down to 1: 5! = 5 · 4 · 3 · 2 · 1 = 120. By definition, 0! = 1. Factorials grow very fast: 10! is already 3,628,800. It is like lining up books on a shelf: 3 different books can be put in 3 · 2 · 1 = 6 orders, because there are 3 choices for the first place, 2 for the next and 1 for the last.

## Core Rule

For a positive integer n, n! = n · (n − 1) · ⋯ · 2 · 1, and 0! = 1. For every integer n ≥ 1, n! = n · (n − 1)!. Here n! is defined only for the integers n ≥ 0.

## Key Steps

1. To find n! for a small n, multiply the integers from n down to 1; 0! is 1.
2. To simplify a quotient of factorials, write the larger factorial as a product that ends in the smaller factorial.
3. Cancel the common factorial, then multiply the factors that are left, whether they sit in the numerator or in the denominator: [[3!|5!]] = [[3!|5 · 4 · 3!]] = [[1|20]].
4. In a sequence formula that is a quotient, such as a_{n} = [[n!|2ⁿ]], find the numerator and the denominator separately for each n, then simplify the fraction.

## Watch Out

Splitting a factorial across a sum or a product. (2 + 3)! is 5! = 120, while 2! + 3! = 8; and (2 · 3)! is 6! = 720, while 2! · 3! = 12. A factorial applies to the whole number inside the parentheses, worked out first.

## Connections

- **Interactive lesson:** [Factorial notation on Quarry School](https://quarry.school/courses/college-algebra/sequences/factorial-notation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/factorial-notation.md)
- **Previous in unit:** [Recursive formulas](./recursive-formulas.md)
- **Next in unit:** [Arithmetic sequences](./arithmetic-sequences.md)
- **Builds on:** [Recursive formulas](../../college-algebra/sequences/recursive-formulas.md) — Building the value for one factorial from the preceding factorial
