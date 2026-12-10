---
id: 24f8a786-7610-5539-9635-27426b9810e6
slug: simplifying-an-expression-step-by-step
title: Simplifying an expression step by step
summary: Picture a jar of coins from four countries.
extractiveSummary: Picture a jar of coins from four countries.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - trigonometric-identities
tags:
- distilled-summary
- mathematics
- quarry-school
- trigonometric-identities
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities
  - trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side
  - trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Simplifying an expression step by step

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a jar of coins from four countries. You cannot count it as it is. So you change every coin into dollars, add them up, and trade each stack of 100 pennies for one dollar bill. The amount never changes; the pile gets smaller. Simplifying a trig expression works the same way. Sine and cosine are the dollars: you change tan, cot, sec and csc into sine and cosine. You put fractions over one bottom and add. You trade sin²t + cos²t, a stack worth exactly 1, for the number 1. You cross out a piece that multiplies the whole top and the whole bottom. Beside each trade you write the exchange rate you used. In trig, that rate is an identity.

## Core Rule

Simplify by replacing an expression, one step at a time, with a shorter one that has the same value. Each step is a named identity (reciprocal identity, quotient identity, Pythagorean identity, or the even function and odd function rules for a negative angle) or an algebra move that keeps the value (common bottom, multiply across, flip and multiply, factor, cancel a shared factor). The result equals the original at every angle where the original is defined.

## Key Steps

1. Say what the question asks: a shorter expression with the same value wherever the original is defined.
2. Rewrite every tan, cot, sec and csc in sine and cosine, and write quotient identity or reciprocal identity beside the line.
3. If an angle is negative, swap cos(−t) for cos t (cosine is an even function) and sin(−t) for −sin t (sine is an odd function).
4. Tidy the fractions: multiply straight across, flip and multiply to divide, and put added fractions over one bottom before adding the tops.
5. Look for a Pythagorean pattern, such as sin²t + cos²t, 1 − sin²t or 1 + tan²t, swap it for its partner, and name the Pythagorean identity.

## Watch Out

Canceling a term instead of a factor. You may cross out only a piece that multiplies the entire top and the entire bottom. In [[cos t + sin t|cos t]] the cos t on top is added to sin t, so it does not cancel; the fraction splits into [[cos t|cos t]] + [[sin t|cos t]] = 1 + tan t. When the piece is in every term on top, factor first and then cancel: [[cos t + sin t · cos t|cos t]] = [[cos t(1 + sin t)|cos t]] = 1 + sin t.

## Connections

- **Interactive lesson:** [Simplifying an expression step by step on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md)
- **Previous in unit:** [Even and odd: what a negative angle does](./even-and-odd-what-a-negative-angle-does.md)
- **Next in unit:** [Proving an identity by working on one side](./proving-an-identity-by-working-on-one-side.md)
- **Builds on:** [The reciprocal and quotient identities](../../trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md) — Rewriting every function in sine and cosine
- **Builds on:** [Even and odd: what a negative angle does](../../trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does.md) — Removing negative angles with the even and odd rules
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Using the Pythagorean identities as named steps
- **Comes back in:** [Proving an identity by working on one side](../../trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md) — Rewriting one side a step at a time
- **Comes back in:** [The usual mistakes in a proof](../../trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof.md) — Naming an identity or algebra move at each step
