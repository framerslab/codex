---
id: e52342bd-5344-5373-9e8b-dac298d7f8a0
slug: multiplying-complex-numbers
title: Multiplying complex numbers
summary: Multiply each term of the first number by each term of the second, then turn every i² into −1.
extractiveSummary: Multiply each term of the first number by each term of the second, then turn every
  i² into −1.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - complex-numbers
tags:
- college-algebra
- complex-numbers
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number
  - college-algebra/complex-numbers/adding-and-subtracting-complex-numbers
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers
  - college-algebra/complex-numbers/powers-of-i-repeat-every-four
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Multiplying complex numbers

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/multiplying-complex-numbers/) (College Algebra → Complex numbers). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/multiplying-complex-numbers.md).

## The Idea

Multiply each term of the first number by each term of the second, then turn every i² into −1.

## The Rule

- i² = −1
- (a + bi)(c + di) = (ac − bd) + (ad + bc)i

## How It Works

1. Write any square root of a negative number with i first, then multiply each term of the first by each term of the second, each with its sign.
2. When both numbers have two terms, that gives four products: first, outer, inner, last.
3. Swap i² for −1: the number in front of i² changes sign, and the i² goes.
4. Add the plain numbers. Add the i terms.
5. Write the answer as a + bi.

## Worked Example

**Question:** Multiply (3 + 2i)(1 + 4i).

1. 3 · 1 = 3
2. 3 · 4i = 12i
3. 2i · 1 = 2i
4. 2i · 4i = 8i² = −8
5. 3 − 8 = −5 and 12i + 2i = 14i

**Answer:** −5 + 14i

## Watch Out

2i · 4i is 8i², which is −8: not 8, not 8i, not −8i. Then check that no i² is left in your answer.

## Quick Check

**Check:** (2 + i)(3 + i) = ?

- 7 + 5i
- 5 + 5i
- 6 + 5i
- 5

**Answer:** 5 + 5i

**Why:** 6 + 2i + 3i + i², and i² = −1, so 6 − 1 + 5i.

## Spoken Summary

Multiply two complex numbers the way you multiply two brackets. When both numbers have two terms, each term of the first times each term of the second gives four products. Then turn every i squared into negative one. For three plus two i, times one plus four i: three times one is three. Three times four i is twelve i. Two i times one is two i. Two i times four i is eight i squared, which is negative eight. Three minus eight is negative five, and twelve i plus two i is fourteen i. The answer is negative five plus fourteen i. Remember: i squared flips the sign and disappears.

## Diagrams

![The product (3 + 2i)(1 + 4i) as four cells: add them to get 3 + 12i + 2i − 8 = −5 + 14i.](./assets/diagrams/multiplying-complex-numbers-picture-1.svg)

## Connections

- **Interactive lesson:** [Multiplying complex numbers on Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/multiplying-complex-numbers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/multiplying-complex-numbers.md)
- **Previous in unit:** [Adding and subtracting complex numbers](./adding-and-subtracting-complex-numbers.md)
- **Next in unit:** [The conjugate and dividing complex numbers](./the-conjugate-and-dividing-complex-numbers.md)
- **Builds on:** [The number i and the square root of a negative number](../../college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number.md) — Replacing i² with −1
- **Builds on:** [Adding and subtracting complex numbers](../../college-algebra/complex-numbers/adding-and-subtracting-complex-numbers.md) — Collecting real terms together and i terms together
- **Comes back in:** [The conjugate and dividing complex numbers](../../college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md) — Multiplying a complex number by its conjugate term by term
- **Comes back in:** [Powers of i repeat every four](../../college-algebra/complex-numbers/powers-of-i-repeat-every-four.md) — Multiplying complex numbers in longer calculations
