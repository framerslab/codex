---
id: 9ca68710-d862-51f7-8618-7b16c18f5d1d
slug: rewriting-with-an-identity-first
title: Rewriting with an identity first
summary: Picture a wallet with dollars and euros, and a bill to pay in dollars.
extractiveSummary: Picture a wallet with dollars and euros, and a bill to pay in dollars.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - trigonometric-equations
tags:
- distilled-summary
- mathematics
- quarry-school
- trigonometric-equations
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  - trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities
  - trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-equations/equations-a-calculator-finishes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Rewriting with an identity first

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/rewriting-with-an-identity-first/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/rewriting-with-an-identity-first.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a wallet with dollars and euros, and a bill to pay in dollars. You cannot pay with the money as it is. First you change the euros into dollars at a fixed rate, and now there is one kind of money to count. A trigonometric equation with both sin t and cos t is that wallet. Your methods so far handle one trigonometric function at a time. So you convert first, with an identity: a fact true at every angle, like a rate that never changes. The identity sin²t + cos²t = 1 trades cos²t for 1 − sin²t. When one sin t faces one cos t, dividing by cos t turns the pair into tan t, as long as cos t is not 0.

## Core Rule

sin²t + cos²t = 1 at every angle, so sin²t = 1 − cos²t and cos²t = 1 − sin²t: replace the squared function and keep the lonely one.

Where cos t ≠ 0, [[sin t|cos t]] = tan t, so sin t = cos t becomes tan t = 1, and a·sin t = b·cos t (a ≠ 0) becomes tan t = [[b|a]]. First test t = [[π|2]] and t = [[3π|2]] in the original, because a division by cos t would lose them if they were solutions.

## Key Steps

1. Say what the equation asks: every solution on one turn, each t in [0, 2π) that makes the two sides equal.
2. Rewrite with an identity until one trigonometric function of t is left; the strategy in this lesson says which identity. Write each swap inside parentheses.
3. If you divide by cos t, first put t = [[π|2]] and t = [[3π|2]] into the original equation and keep any that work.
4. Get a 0 on one side. If the equation is a quadratic in the function or has a common factor, factor it, treating the function as a single unknown.
5. Solve each piece with the reference angle and the quadrants. Throw out any value of sine or cosine outside [−1, 1].

## Watch Out

Dividing both sides by cos t, or by sin t, without testing where it is zero. Division by zero is not allowed, so every solution with cos t = 0, at t = [[π|2]] or t = [[3π|2]], disappears without any warning; for sin t the angles are t = 0 and t = π. In 2 sin t cos t = cos t, a division loses [[π|2]] and [[3π|2]]. Test those angles in the original equation before dividing, and when the function sits in every term, factor it out instead of dividing.

## Connections

- **Interactive lesson:** [Rewriting with an identity first on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/rewriting-with-an-identity-first/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/rewriting-with-an-identity-first.md)
- **Previous in unit:** [Equations that factor like a quadratic](./equations-that-factor-like-a-quadratic.md)
- **Next in unit:** [Equations a calculator finishes](./equations-a-calculator-finishes.md)
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Replacing a squared function with the Pythagorean identity
- **Builds on:** [The reciprocal and quotient identities](../../trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md) — Turning sin t over cos t into tan t
- **Builds on:** [Equations that factor like a quadratic](../../trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic.md) — Treating one remaining function as a single unknown
