---
id: 729e9967-d0f9-54f9-bc0c-74bebe761789
slug: the-domain-of-a-rational-function
title: The domain of a rational function
summary: Picture a vending machine with one broken button.
extractiveSummary: Picture a vending machine with one broken button.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - rational-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- rational-functions
relationships:
  prerequisites: &id001
  - college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  - college-algebra/rational-functions/intercepts-of-a-rational-function
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
  - college-algebra/linear-and-rational-equations/rational-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# The domain of a rational function

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/the-domain-of-a-rational-function/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/the-domain-of-a-rational-function.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a vending machine with one broken button. Every other button drops a snack. Press the broken one and nothing comes out. A rational function is a fraction machine: one polynomial on top, another polynomial on the bottom. You feed it a number for x. It works out the top, works out the bottom, then divides. Almost every number goes through. The only numbers that fail are the ones that turn the bottom into 0, because no number can be divided by 0. The domain is the list of buttons that work: every real number except the ones that make the bottom zero. Finding the domain means finding the broken buttons and taping over them.

## Core Rule

A rational function has the form f(x) = [[P(x)|Q(x)]], where P(x) and Q(x) are polynomials and Q(x) is not the zero polynomial.

Domain of f: every real number x with Q(x) ≠ 0. Solve Q(x) = 0 on the original formula, before any canceling, and leave out each solution.

## Key Steps

1. Say what is asked. 'Find the domain' means: list every input x that gives an output.
2. Cover the top. Copy down only the bottom of the formula as it was given. Do not cancel anything first.
3. Set the bottom equal to 0. This hunts for the inputs that would make the machine divide by 0.
4. Solve that equation. If the bottom is a line, undo the adding and the multiplying. If it has x² or higher, factor it and set each factor equal to 0.
5. Plug each solution back into the original bottom and confirm that you get 0.

## Watch Out

Canceling before you find the domain. f(x) = [[x² − 1|x − 1]] factors to [[(x − 1)(x + 1)|x − 1]] and cancels to x + 1, which looks as if it accepts every number. But the original formula at x = 1 is 0 ÷ 0, which has no answer. The domain is still (−∞, 1) ∪ (1, ∞). Always solve bottom = 0 on the formula as it was given, and simplify only after that.

## Diagrams

![The graph of y = 1/(x − 3) for x from −2 to 8, with the domain marked.](./assets/diagrams/the-domain-of-a-rational-function-picture-1.svg)

## Connections

- **Interactive lesson:** [The domain of a rational function on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/the-domain-of-a-rational-function/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/the-domain-of-a-rational-function.md)
- **Previous in unit:** [The reciprocal function and arrow notation](./the-reciprocal-function-and-arrow-notation.md)
- **Next in unit:** [Vertical asymptotes and holes](./vertical-asymptotes-and-holes.md)
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Reading the top and bottom of the fraction as polynomials
- **Comes back in:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Starting from the inputs that make the bottom zero
- **Comes back in:** [Intercepts of a rational function](../../college-algebra/rational-functions/intercepts-of-a-rational-function.md) — Listing the domain from the original bottom
- **Comes back in:** [Inverses of rational functions](../../college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md) — Excluding the input that makes the bottom zero
- **Comes back in:** [Rational equations](../../college-algebra/linear-and-rational-equations/rational-equations.md) — Finding the values that make a denominator zero
