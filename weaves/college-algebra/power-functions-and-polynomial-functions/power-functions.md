---
id: f842413c-fd76-534c-a73c-8ac976835175
slug: power-functions
title: Power functions
summary: A power function is f(x) = kx^{p}, with a fixed number k other than 0 and a fixed power p; for
  a whole-number p, the power sets the shape, k multiplies every height, and a negative k flips it.
extractiveSummary: A power function is f(x) = kx^{p}, with a fixed number k other than 0 and a fixed power
  p; for a whole-number p, the power sets the shape, k multiplies every height, and a negative k flips
  it.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - power-functions-and-polynomial-functions
tags:
- college-algebra
- mathematics
- power-functions-and-polynomial-functions
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Power functions

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/power-functions/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/power-functions.md).

## The Idea

A power function is f(x) = kx^{p}, with a fixed number k other than 0 and a fixed power p; for a whole-number p, the power sets the shape, k multiplies every height, and a negative k flips it.

## The Rule

- Power function: f(x) = kx^{p}, where k and p are fixed numbers, with k ≠ 0; k multiplies every height, and a negative k flips the graph across the x-axis.
- In kx^{p}, the power belongs to x alone: work out x^{p} first, then multiply by k. In (2x)³, the power covers the 2 too, so (2x)³ = 8x³.
- For a whole-number p: an odd power gives opposite values of x^{p} for opposite inputs; an even power gives equal values.

## How It Works

1. Rewrite the formula as one number times one power, keeping the original allowed inputs: (2x)³ = 8x³. Graph with these steps only if it fits kx^{p} with k ≠ 0 for every real x. Other power functions, such as [[1|x]] or √{x}, have their own allowed inputs.
2. This graphing method is for a whole-number p. p = 0 gives the flat line y = k, and p = 1 a straight line through the origin. Otherwise, say whether p is even or odd, and start from the shape of y = x^{p}.
3. Make a table: put each negative input in parentheses, as 2(−2)³, then work out the power first and multiply by k.
4. Plot the points and join them smoothly in the shape of y = x^{p} after multiplying its heights by k: a negative k flips it across the x-axis.
5. Check: for an odd power, opposite inputs give opposite outputs; for an even power, equal outputs. Also f(1) = k.

## Worked Example

**Question:** For f(x) = 2x³, name k and p, say whether p is even or odd, and find f(−2), f(−1), f(0), f(1) and f(2).

1. k = 2 and p = 3, an odd power.
2. f(−2) = 2(−2)³ = 2(−8) = −16 and f(−1) = 2(−1)³ = −2
3. f(0) = 0, f(1) = 2 and f(2) = 2(8) = 16
4. The graph is y = x³ stretched to twice the height.
5. Check: −16 and 16, and −2 and 2, are opposite pairs.

**Answer:** k = 2, p = 3 (odd); the outputs are −16, −2, 0, 2 and 16: the shape of y = x³, twice as tall.

## Watch Out

Letting the power grab the number in front. In f(x) = −3x², at x = 2, square first: 2² = 4, then multiply by −3 to get −12. Squaring −6 gives 36, the output of (−3x)², a different function.

## Quick Check

**Check:** For f(x) = −3x², what is f(2)?

- −12
- 36
- 12
- −36

**Answer:** −12

**Why:** Square the input first, 2² = 4, then multiply by −3: −12.

## Spoken Summary

A power function is a fixed number k, not zero, times a fixed power of x, like two x cubed. The number in front is k, and the power is p. In this form, the power belongs to x alone, so you work out the power first and multiply by k afterward. For an odd whole-number power, like a cube, x cubed keeps the minus sign of a negative input, before you multiply by k, so opposite inputs give opposite outputs. For two x cubed, the input two gives sixteen and negative two gives negative sixteen. Its graph is the cube shape, stretched to twice the height.

## Diagrams

![The graph of y = x² for x from −2 to 2, solid, beside y = x³, dashed.](./assets/diagrams/power-functions-picture-1.svg)

## Connections

- **Interactive lesson:** [Power functions on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/power-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/power-functions.md)
- **Next in unit:** [End behavior of a power function](./end-behavior-of-a-power-function.md)
- **Comes back in:** [End behavior of a power function](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function.md) — Reading a power function as kx^{p} with its coefficient k and power p
- **Comes back in:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Building a polynomial as a sum of power functions kx^{p}
