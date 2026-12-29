---
id: d4bd17bd-2804-5752-88ad-ef77c7f09a3e
slug: what-an-identity-is-and-how-it-differs-from-an-equation
title: What an identity is and how it differs from an equation
summary: 'An equation is a question: for which angles do the two sides come out equal?'
extractiveSummary: 'An equation is a question: for which angles do the two sides come out equal?'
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
  prerequisites: &id001 []
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities
  - trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side
  - trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# What an identity is and how it differs from an equation

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An equation is a question: for which angles do the two sides come out equal? Usually only some angles work. An identity is a different kind of claim. It says two calculations give the same number for every angle you put in, as long as both make sense at that angle. Think of clocks. A clock stopped at 3:00 matches the real time twice a day. That is like an equation. Two working clocks set to the same time match at every moment. That is like an identity. Now notice what one glance can tell you. If you glance once and the clocks disagree, they are not always the same. If you glance once and they agree, you may have caught the stopped clock at its lucky moment.

## Core Rule

An identity is an equation whose two sides are equal at every angle t where both sides are defined. One angle where both sides are defined and come out different, called a counterexample, proves a claim is not an identity; no number of angles where the sides agree proves that it is.

## Key Steps

1. Say in plain words what the claim promises: the left side equals the right side at every angle where both are defined.
2. Find the angles to leave out: any angle where a side has no value. In this unit that happens where the bottom of a fraction is 0, or where a square root would hold a negative number. Those angles count neither for nor against the claim. Every other angle is allowed.
3. Pick an allowed test angle whose sine and cosine you know exactly, preferably 30° or 60°, where neither is 0 and the two are different.
4. Work out the left side and the right side separately, with exact values.
5. If the two numbers differ, stop: the claim is not an identity, and your angle is a counterexample, an example that breaks the claim.

## Watch Out

Testing one angle, seeing the two sides agree, and calling the claim an identity. Agreement proves nothing: sin t + cos t = 1 agrees at 0° and at 90° and is still false, since at 30° the left side is [[1 + √{3}|2]] ≈ 1.366, not 1. Use test angles only to disprove; to prove, give a reason that covers every allowed angle.

## Diagrams

![The graph of y = 1.4142 sin(x + π/4) for x from 0 to 2π.](./assets/diagrams/what-an-identity-is-and-how-it-differs-from-an-equation-picture-1.svg)

## Connections

- **Interactive lesson:** [What an identity is and how it differs from an equation on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation.md)
- **Next in unit:** [The reciprocal and quotient identities](./the-reciprocal-and-quotient-identities.md)
- **Comes back in:** [The reciprocal and quotient identities](../../trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md) — Stating where each identity holds
- **Comes back in:** [Proving an identity by working on one side](../../trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md) — Reading an identity as equal at every angle where both sides are defined
- **Comes back in:** [Why cos(a + b) is not cos a + cos b](../../trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b.md) — Disproving a claimed identity with one counterexample
