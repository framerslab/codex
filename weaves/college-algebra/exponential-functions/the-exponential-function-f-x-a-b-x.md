---
id: fb6ab88a-6db6-58d6-bd9f-76f41c1ba228
slug: the-exponential-function-f-x-a-b-x
title: The exponential function f(x) = a · b^{x}
summary: An exponential function f(x) = a · b^{x} starts at a when x = 0 and multiplies by the growth
  factor b at each step of 1, with a ≠ 0, b > 0 and b ≠ 1.
extractiveSummary: An exponential function f(x) = a · b^{x} starts at a when x = 0 and multiplies by the
  growth factor b at each step of 1, with a ≠ 0, b > 0 and b ≠ 1.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-functions
tags:
- college-algebra
- exponential-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  - college-algebra/exponential-functions/find-the-equation-from-two-points
  - college-algebra/exponential-functions/compound-interest
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base
  - college-algebra/sequences/geometric-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# The exponential function f(x) = a · b^{x}

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md).

## The Idea

An exponential function f(x) = a · b^{x} starts at a when x = 0 and multiplies by the growth factor b at each step of 1, with a ≠ 0, b > 0 and b ≠ 1.

## The Rule

- f(x) = a · b^{x}, with a ≠ 0, b > 0 and b ≠ 1.
- f(0) = a, the initial value; b is the growth factor.
- For a > 0: b > 1 is growth, and 0 < b < 1 is decay.

## How It Works

1. Read a, the starting amount, and b, the growth factor.
2. Check that a ≠ 0, b > 0 and b ≠ 1.
3. Work out b^{x} first: the exponent belongs to b alone. A negative exponent flips: b^{−n} = [[1|b^{n}]].
4. Multiply by a.
5. For a > 0, read growth or decay from b: above 1 grows, and between 0 and 1 decays.

## Worked Example

**Question:** f(x) = 3 · 2^{x}. Find f(4) and f(−1).

1. 2⁴ = 16, so f(4) = 3 · 16 = 48.
2. 2^{−1} = [[1|2]], so f(−1) = 3 · [[1|2]] = [[3|2]].

**Answer:** f(4) = 48 and f(−1) = [[3|2]].

## Watch Out

Multiplying a by b before taking the power. 3 · 2⁴ is 3 · 16 = 48, not 6⁴ = 1296.

## Quick Check

**Check:** Which describes f(x) = 5 · 0.8^{x}?

- Decay, starting at 5
- Growth, starting at 5
- Decay, starting at 0.8
- Growth, starting at 0.8

**Answer:** Decay, starting at 5

**Why:** a = 5 is the starting amount, and with a > 0, a factor between 0 and 1 means decay.

## Spoken Summary

Picture a jar of bacteria that starts with three thousand cells and doubles every hour. Measured in thousands of cells, the amount after x hours is three times two raised to the power x. Two numbers tell the story. a is the amount at the start, when x is zero. b is what each step multiplies by, the growth factor. The base b is positive and not one, and a is not zero. For three times two to the x, f of four is three times sixteen, forty-eight, and f of negative one is three halves.

## Diagrams

![The graph of y = 3·2^x for x from −3 to 4.](./assets/diagrams/the-exponential-function-f-x-a-b-x-picture-1.svg)

## Connections

- **Interactive lesson:** [The exponential function f(x) = a · b^{x} on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md)
- **Previous in unit:** [Linear growth adds, exponential growth multiplies](./linear-growth-adds-exponential-growth-multiplies.md)
- **Next in unit:** [Growth and decay by a percent](./growth-and-decay-by-a-percent.md)
- **Comes back in:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Writing the model with a starting amount and a growth factor
- **Comes back in:** [Find the equation from two points](../../college-algebra/exponential-functions/find-the-equation-from-two-points.md) — Reading the starting amount as the output at input 0
- **Comes back in:** [Compound interest](../../college-algebra/exponential-functions/compound-interest.md) — Recognizing growth by a fixed factor as an exponential function
- **Comes back in:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Using the exponential function b^{x} with a positive base other than 1
- **Comes back in:** [Exponential inequalities with one base](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base.md) — Reading growth from a base above 1 and decay from a base between 0 and 1
- **Comes back in:** [Geometric sequences](../../college-algebra/sequences/geometric-sequences.md) — Seeing the step count in the exponent, as in an exponential function
