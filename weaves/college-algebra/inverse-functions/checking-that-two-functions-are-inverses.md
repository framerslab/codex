---
id: 46af4a66-da1f-571a-ba3e-687881ff9ac5
slug: checking-that-two-functions-are-inverses
title: Checking that two functions are inverses
summary: 'Two functions are inverses when each order gives back every input that the function applied
  first accepts: f(g(x)) = x and g(f(x)) = x.'
extractiveSummary: 'Two functions are inverses when each order gives back every input that the function
  applied first accepts: f(g(x)) = x and g(f(x)) = x.'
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
  - college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  - college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Checking that two functions are inverses

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/checking-that-two-functions-are-inverses/) (College Algebra → Inverse functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/checking-that-two-functions-are-inverses.md).

## The Idea

Two functions are inverses when each order gives back every input that the function applied first accepts: f(g(x)) = x and g(f(x)) = x.

## The Rule

- f and g are inverses exactly when f(g(x)) = x for every x that g accepts, and g(f(x)) = x for every x that f accepts.
- Then g is f^{−1}, and f is g^{−1}.
- If either one fails, even for one input, they are not inverses.

## How It Works

1. Write both rules, f(x) and g(x), side by side.
2. First order, f(g(x)): g takes the starting input. Put the whole formula for g(x), in parentheses, wherever f has x, and simplify. It must equal x at every input g accepts.
3. Second order, g(f(x)): f takes the starting input. Put the whole formula for f(x), in parentheses, wherever g has x, and simplify. It must equal x at every input f accepts.
4. Yes only if both orders give x for every allowed starting input of the function you use first. An order fails if the second function cannot take the first one's output, or if the trip returns a different number.
5. Spot check: start each trip with a number the first function accepts. A failed trip disproves the claim, but a passing one proves only that case.

## Worked Example

**Question:** Are f(x) = 3x − 5 and g(x) = [[x + 5|3]] inverses of each other?

1. f(g(x)) = 3 · [[x + 5|3]] − 5 = x + 5 − 5 = x
2. g(f(x)) = [[(3x − 5) + 5|3]] = [[3x|3]] = x
3. Both orders give exactly x.

**Answer:** Yes. f(g(x)) = x and g(f(x)) = x, so g = f^{−1}.

## Watch Out

Stopping after one order. With f(x) = x², which accepts every real number, and g(x) = √{x}, f(g(x)) = (√{x})² = x passes for x ≥ 0, the inputs the square root accepts. But g(f(−3)) = √{9} = 3, not −3. Write both lines before you answer yes.

## Quick Check

**Check:** For f(x) = x² and g(x) = √{x}, f(g(x)) = x for x ≥ 0, but g(f(−3)) = 3. Are f and g inverses?

- No
- Yes, because the first order works
- Only for x = 0

**Answer:** No

**Why:** Both orders must give back every allowed starting input. g(f(−3)) = 3, not −3, so they are not inverses.

## Spoken Summary

Think of a round trip on two buses. Ride the first bus, then the second, and see if you step off where you started. Then try it from the other end. Two functions are tested the same way. Put the whole formula for one, in parentheses, into the other, and simplify. In each order, every input the first function accepts must come back unchanged. One number that comes back proves only that case. For f of x equals three x minus five, and g of x equals the quantity x plus five, divided by three, both orders give x, so they are inverses.

## Diagrams

![Two machines in a row: x goes into g, g(x) comes out and goes into f, and x comes out.](./assets/diagrams/checking-that-two-functions-are-inverses-picture-1.svg)

## Connections

- **Interactive lesson:** [Checking that two functions are inverses on Quarry School](https://quarry.school/courses/college-algebra/inverse-functions/checking-that-two-functions-are-inverses/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverse-functions/checking-that-two-functions-are-inverses.md)
- **Previous in unit:** [Undoing a function, and what f^-1 means](./undoing-a-function-and-what-f-1-means.md)
- **Next in unit:** [One-to-one functions and the horizontal line test](./one-to-one-functions-and-the-horizontal-line-test.md)
- **Builds on:** [Undoing a function, and what f^-1 means](../../college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md) — Using that an inverse sends each output back to its input
- **Comes back in:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Checking the inverse by composing back to the start
- **Comes back in:** [A function and its inverse undo each other](../../college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md) — Composing both orders to check for x
