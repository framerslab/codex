---
id: b89ecfb0-c589-5a61-84ee-7b7f9f8f1794
slug: the-reciprocal-and-quotient-identities
title: The reciprocal and quotient identities
summary: 'Every trig function can be built from two: sine and cosine.'
extractiveSummary: 'Every trig function can be built from two: sine and cosine.'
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
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  - trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step
  - trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference
  - trigonometry/trigonometric-equations/rewriting-with-an-identity-first
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The reciprocal and quotient identities

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every trig function can be built from two: sine and cosine. Picture an arcade sign that says 4 tokens for 1 dollar. A second sign could say 1 token costs [[1|4]] of a dollar. Both signs give the same deal; the second is the first turned upside down. Turning a fraction upside down gives its **reciprocal**. Cosecant is sine turned upside down, secant is cosine turned upside down, and cotangent is tangent turned upside down. Tangent is a **quotient**, the result of a division: sine divided by cosine. Each of these facts, written as an equation, is a reciprocal identity or a quotient identity. One catch: whatever sits in the bottom of a fraction must not be 0.

## Core Rule

Reciprocal identities: csc t = [[1|sin t]], sec t = [[1|cos t]], cot t = [[1|tan t]]; flipped back, sin t = [[1|csc t]], cos t = [[1|sec t]], tan t = [[1|cot t]].

Quotient identities: tan t = [[sin t|cos t]] and cot t = [[cos t|sin t]].

Each holds at every angle where both sides are defined. tan t and sec t are undefined (have no value) where cos t = 0: t = [[π|2]] + kπ, which is 90° + k · 180°. csc t and cot t are undefined where sin t = 0: t = kπ, which is k · 180°. Here k is any integer: …, −2, −1, 0, 1, 2, …

## Key Steps

1. Say what the question asks: which angle goes in, and which function's value must come out.
2. Pick the identity: a flip of sine, cosine or tangent is a reciprocal identity; sine and cosine divided one by the other is a quotient identity.
3. Write the function as a fraction in sin t and cos t: csc t = [[1|sin t]], sec t = [[1|cos t]], tan t = [[sin t|cos t]], cot t = [[cos t|sin t]].
4. Look at the bottom. If it is 0 at your angle, the function is undefined there, and you are done.
5. Otherwise put in the numbers from the point (cos t, sin t) and divide: multiply by the flip, cancel, and rationalize any square root left in the bottom.

## Watch Out

Matching by first letter. Secant starts with s like sine, so it is tempting to write sec t = [[1|sin t]]. It is the other way round: secant is the flip of cosine, and cosecant is the flip of sine. Use the memory device **each pair has one co** (sine with cosecant, cosine with secant, tangent with cotangent), then test with a number: sec 0° must be [[1|cos 0°]] = 1, while [[1|sin 0°]] = [[1|0]] has no value.

## Diagrams

![The unit circle with the point P at 40° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-reciprocal-and-quotient-identities-picture-1.svg)

## Connections

- **Interactive lesson:** [The reciprocal and quotient identities on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md)
- **Previous in unit:** [What an identity is and how it differs from an equation](./what-an-identity-is-and-how-it-differs-from-an-equation.md)
- **Next in unit:** [The Pythagorean identities from the unit circle](./the-pythagorean-identities-from-the-unit-circle.md)
- **Builds on:** [What an identity is and how it differs from an equation](../../trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation.md) — Stating where each identity holds
- **Comes back in:** [Simplifying an expression step by step](../../trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md) — Rewriting every function in sine and cosine
- **Comes back in:** [The tangent of a sum or a difference](../../trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference.md) — Writing tangent as sine over cosine
- **Comes back in:** [Rewriting with an identity first](../../trigonometry/trigonometric-equations/rewriting-with-an-identity-first.md) — Turning sin t over cos t into tan t
