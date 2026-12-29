---
id: a2c3dc5f-9596-519e-b87c-54a52d3eb8aa
slug: proving-an-identity-by-working-on-one-side
title: Proving an identity by working on one side
summary: Someone hands you a handful of coins, three quarters and five nickels, and says it is one dollar.
extractiveSummary: Someone hands you a handful of coins, three quarters and five nickels, and says it
  is one dollar.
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
  - trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation
  - trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Proving an identity by working on one side

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Someone hands you a handful of coins, three quarters and five nickels, and says it is one dollar. To prove it, you do not argue. You trade: five nickels for one quarter, then four quarters for a dollar bill. Each trade keeps the value the same, so when you hold one dollar bill, you have shown the handful was a dollar all along. Proving an identity works the same way. The messy side is the handful of coins. Each trade is a fact you already know, such as tan t = [[sin t|cos t]]. You keep trading on that one side until it reads exactly like the other side. You never reach across and change the other side to make them match.

## Core Rule

To prove an identity in this course, work on one side. Start with the more complicated side and rewrite it one step at a time, using only facts already known: the reciprocal, quotient and Pythagorean identities, the negative-angle facts, and fraction rules that keep the value (a common denominator, factoring, canceling a common factor, multiplying the top and the bottom by the same expression where it is not 0). Stop when the line reads exactly as the other side: the chain of equal lines proves the identity at every angle where every line is defined, and an angle a step leaves out, where both sides of the claim are defined, is checked on its own.

An argument that instead starts from the claim and does the same thing to both of its sides, such as moving a term (a piece joined to the rest by + or −) across the equals sign, shows only where the claim leads. It becomes a proof once every step is shown to run backwards, with any angle where a step cannot run backwards checked on its own. Working on one side needs no such check, which is why it is the method used here.

## Key Steps

1. Read the claim and decide which side is more complicated: more functions, more fractions, more terms or higher powers.
2. Copy that side alone. The other side is the target: do not write on it, and do not move anything across the equals sign.
3. Rewrite the side one step at a time. Each step is a new line that begins with =, made with the strategies in this lesson: sine and cosine, Pythagorean substitution, factoring, or multiplying by a conjugate.
4. Beside each step, name the identity or fraction rule that makes it true.
5. Stop when the line reads exactly as the target, and say that the identity holds.

## Watch Out

The most common mistake is treating the claim like an equation to solve by moving a term across its equals sign, as in turning sec²t − tan²t = 1 into sec²t = 1 + tan²t. That starts from the claim before it is proved, so it shows only where the claim leads, and it is a proof only if every step can be run backwards. Copy one side alone, write = and the next form of that same side, and keep going until it reads exactly as the other side.

## Diagrams

![A function machine: (csc t − sin t)·tan t goes in, the rule is only identities you already know and fraction rules, one step at a time, and cos t comes out.](./assets/diagrams/proving-an-identity-by-working-on-one-side-picture-1.svg)

## Connections

- **Interactive lesson:** [Proving an identity by working on one side on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md)
- **Previous in unit:** [Simplifying an expression step by step](./simplifying-an-expression-step-by-step.md)
- **Next in unit:** [The usual mistakes in a proof](./the-usual-mistakes-in-a-proof.md)
- **Builds on:** [What an identity is and how it differs from an equation](../../trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation.md) — Reading an identity as equal at every angle where both sides are defined
- **Builds on:** [Simplifying an expression step by step](../../trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md) — Rewriting one side a step at a time
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Using the Pythagorean identities and their rearrangements as known facts
- **Comes back in:** [The usual mistakes in a proof](../../trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof.md) — Changing only one side of the claim
