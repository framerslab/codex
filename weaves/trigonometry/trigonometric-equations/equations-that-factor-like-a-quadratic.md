---
id: d3619100-43a0-51c7-a5b1-c2686c8de646
slug: equations-that-factor-like-a-quadratic
title: Equations that factor like a quadratic
summary: A trigonometric equation such as 2 sin² t − 7 sin t − 4 = 0 looks crowded.
extractiveSummary: A trigonometric equation such as 2 sin² t − 7 sin t − 4 = 0 looks crowded.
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
  - trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle
  - trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-equations/rewriting-with-an-identity-first
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Equations that factor like a quadratic

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A trigonometric equation such as 2 sin² t − 7 sin t − 4 = 0 looks crowded. (sin² t means sin t times itself.) The trick: cover every sin t with a sticky note marked u. What is left, 2u² − 7u − 4 = 0, is a quadratic you already know how to factor. So you solve in two stages, like finding a seat on a Ferris wheel of radius 1: first the height (the value of sin t), then the spots on the wheel at that height (the angles). No seat is ever more than 1 above or below the center, so if the algebra hands you a height of 4, nothing matches. You cross it out.

## Core Rule

An equation a·sin² t + b·sin t + c = 0, with a ≠ 0, is a quadratic in sin t: writing u = sin t gives au² + bu + c = 0. Its solutions are the angles t with sin t = u, for each answer u of the quadratic with −1 <= u <= 1; an answer outside [−1, 1] gives no angle. Cosine works the same way. For tangent, keep every real answer, since tangent takes every real value.

## Key Steps

1. Get 0 on one side: add or subtract on both sides until every term sits on the left and the right side is 0.
2. Make sure only one trig function appears (all sin t, or all cos t, or all tan t), with its square in one term.
3. Write u for that function, so sin² t becomes u² and sin t becomes u.
4. Factor the quadratic in u: pull out a common factor when there is no plain number term; otherwise split the middle term and group. Multiply back to check. An equation that comes already factored, such as (sin t − 1)(sin t + 2) = 0, skips this step.
5. Set each factor equal to 0 and solve for u (the zero-product rule). Plug each u back into the factored form to see the product is 0.

## Watch Out

Stopping at the values of sin t. Factoring hands you numbers such as sin t = −[[1|2]] and sin t = 4, not angles. Each number still needs two more steps: throw it out if it is below −1 or above 1, and otherwise turn it into every angle on one turn with that sine (one angle for 1 and −1, two for the others). Only those angles are the answers.

## Diagrams

![The graph of y = sin x for x from 0 to 2π.](./assets/diagrams/equations-that-factor-like-a-quadratic-picture-1.svg)

## Connections

- **Interactive lesson:** [Equations that factor like a quadratic on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic.md)
- **Previous in unit:** [Equations with a multiple of the angle](./equations-with-a-multiple-of-the-angle.md)
- **Next in unit:** [Rewriting with an identity first](./rewriting-with-an-identity-first.md)
- **Builds on:** [Solving sin t = c, cos t = c and tan t = c on one turn](../../trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn.md) — Solving sin t = u for each answer u
- **Comes back in:** [Rewriting with an identity first](../../trigonometry/trigonometric-equations/rewriting-with-an-identity-first.md) — Treating one remaining function as a single unknown
