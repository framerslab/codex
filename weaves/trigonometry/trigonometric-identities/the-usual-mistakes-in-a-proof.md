---
id: fab7a90b-7b18-52f9-bc18-1d693b4c9b43
slug: the-usual-mistakes-in-a-proof
title: The usual mistakes in a proof
summary: Picture a friend who tells you every outfit looks great, even the shirt with a ketchup stain.
extractiveSummary: Picture a friend who tells you every outfit looks great, even the shirt with a ketchup
  stain.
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
  - trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side
  - trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The usual mistakes in a proof

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a friend who tells you every outfit looks great, even the shirt with a ketchup stain. Their praise tells you nothing, because they would say it no matter what. Some moves in a proof behave like that friend: they can take a false line and hand back a true one. Call such a move a **one-way step**, because you can walk forward through it but cannot count on walking back. After a one-way step, a true line proves nothing about the line before it. This lesson shows the three usual mistakes: starting from the claim and working both sides as if you were solving an equation, squaring both sides, and dividing by something that can be zero. For each one you will see it fool you, then the safe move to make instead.

## Core Rule

A proof of an identity leads from facts already known to the claim. The method of this course starts from one side alone and changes only that side, one known identity or algebra move at a time, until it becomes the other side.

An argument that starts from the whole claim and does the same thing to both sides shows only where the claim leads. It becomes a proof once every step is shown to walk back, with any angle where a step cannot walk back checked on its own. Squaring both sides walks back only where the two sides are known to have the same sign. Multiplying both sides by an expression does not walk back where that expression is 0, and dividing both sides by it is not possible there.

## Key Steps

1. Pick the more complicated side of the claim. It is the only side you will change.
2. Write that side alone as your first line, with no equals sign and no other side yet.
3. Change it one step at a time, with an identity you name or an algebra move: combining fractions, factoring, or multiplying one fraction's top and bottom by the same expression.
4. Before you cancel, check that the factor sits in both the top and the bottom of one fraction.
5. Do not square, multiply or divide the two sides of the claim: each of those moves starts from the claim and needs a walk-back check that this method never needs.

## Watch Out

The most common mistake is writing the claim as the first line and then doing the same thing to both sides until a true line appears. It feels like solving an equation, but it starts from the very thing you are proving, and the same moves can carry a false claim to a true line, so the true line proves the claim only if every step can be walked back. Start from one side alone and turn it into the other.

## Connections

- **Interactive lesson:** [The usual mistakes in a proof on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-usual-mistakes-in-a-proof.md)
- **Previous in unit:** [Proving an identity by working on one side](./proving-an-identity-by-working-on-one-side.md)
- **Builds on:** [Proving an identity by working on one side](../../trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md) — Changing only one side of the claim
- **Builds on:** [Simplifying an expression step by step](../../trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md) — Naming an identity or algebra move at each step
