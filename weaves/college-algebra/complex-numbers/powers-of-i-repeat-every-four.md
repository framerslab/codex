---
id: 9913fd81-5d8e-52cd-a990-d11afaf19489
slug: powers-of-i-repeat-every-four
title: Powers of i repeat every four
summary: Powers of i go i, −1, −i, 1, then repeat, so only the remainder of the exponent divided by 4
  matters.
extractiveSummary: Powers of i go i, −1, −i, 1, then repeat, so only the remainder of the exponent divided
  by 4 matters.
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
  - college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers
  - college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number
  - college-algebra/complex-numbers/multiplying-complex-numbers
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Powers of i repeat every four

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/powers-of-i-repeat-every-four/) (College Algebra → Complex numbers). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/powers-of-i-repeat-every-four.md).

## The Idea

Powers of i go i, −1, −i, 1, then repeat, so only the remainder of the exponent divided by 4 matters.

## The Rule

- i^{1} = i, i² = −1, i³ = −i, i^{4} = 1
- For a whole number n: i^{n} = i^{r}, where r is the remainder of n ÷ 4

## How It Works

1. Divide the exponent by 4 when the base is i.
2. Keep the remainder. Ignore the quotient: it counts full groups of four, and each group is 1.
3. Remainder 1 gives i; remainder 2 gives −1.
4. Remainder 3 gives −i; remainder 0 gives 1.
5. The cycle is for a power of i alone. A sign or number outside stays outside: −i² = −(−1) = 1. A power on parentheses covers everything inside: (−i)² = −1, and (2i)^{4} = 2^{4} · i^{4} = 16.

## Worked Example

**Question:** Simplify i^{47}.

1. 47 ÷ 4 = 11 remainder 3
2. Ignore the 11; keep the 3
3. i^{47} = i³
4. i³ = i² · i = −i

**Answer:** −i

## Watch Out

Use the remainder, not the quotient; and remainder 0 gives 1, never 0.

## Quick Check

**Check:** i^{100} = ?

- 0
- i
- 1
- −1

**Answer:** 1

**Why:** 100 ÷ 4 = 25 remainder 0, and remainder 0 gives 1.

## Spoken Summary

The powers of i repeat every four. i to the first is i. i squared is negative one. i cubed is negative i. i to the fourth is one. Then the list starts over. So for a whole-number power of i, divide the exponent by four and keep only the remainder. For i to the forty-seventh, forty-seven divided by four is eleven, remainder three. Ignore the eleven. The answer is i cubed, which is negative i. Remainder one gives i, two gives negative one, three gives negative i, and zero gives one. A remainder of zero means the answer is one, never zero.

## Diagrams

![A table of the inputs n and the outputs iⁿ: 1 gives i, 2 gives −1, 3 gives −i, 4 gives 1, 5 gives i, 6 gives −1, 7 gives −i and 8 gives 1.](./assets/diagrams/powers-of-i-repeat-every-four-picture-1.svg)

## Connections

- **Interactive lesson:** [Powers of i repeat every four on Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/powers-of-i-repeat-every-four/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/powers-of-i-repeat-every-four.md)
- **Previous in unit:** [The conjugate and dividing complex numbers](./the-conjugate-and-dividing-complex-numbers.md)
- **Builds on:** [The number i and the square root of a negative number](../../college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number.md) — Building each power of i from i² = −1
- **Builds on:** [Multiplying complex numbers](../../college-algebra/complex-numbers/multiplying-complex-numbers.md) — Multiplying complex numbers in longer calculations
