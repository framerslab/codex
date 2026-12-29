---
id: 5809a649-b0ed-55db-bd31-af8466b1d0b7
slug: why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse
title: Why a trig function needs its domain cut before it can have an inverse
summary: 'A function is a machine: one input goes in, one output comes out.'
extractiveSummary: 'A function is a machine: one input goes in, one output comes out.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - inverse-trigonometric-functions
tags:
- distilled-summary
- inverse-trigonometric-functions
- mathematics
- quarry-school
- trigonometry
relationships:
  prerequisites: &id001
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  - trigonometry/inverse-trigonometric-functions/the-inverse-cosine
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Why a trig function needs its domain cut before it can have an inverse

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A function is a machine: one input goes in, one output comes out. An inverse function runs the machine backward: you hand it an output and it hands back the input. That can only work if no two inputs share an output. Picture a seat on a Ferris wheel. Its height above the hub works like the sine of the angle the wheel has turned. On every lap the seat passes most heights twice, once going up and once coming down, and the laps repeat forever. Hearing only that the seat is level with the hub, you cannot tell where it is. So everyone agrees to watch one stretch: the climb from the bottom to the top. On that climb, each height happens exactly once.

## Core Rule

**Horizontal line test:** a function has an inverse function exactly when no horizontal line crosses its graph more than once. A function that passes is called a **one-to-one function**. Every trig function repeats, so each one fails the test and must be cut first. Sine is cut to the **restricted domain** [−[[π|2]], [[π|2]]], where sin θ takes every value in [−1, 1] exactly once.

## Key Steps

1. Say in plain words what is asked: can the function be run backward, that is, does each output come from only one input?
2. Picture the graph with inputs across and outputs up. For sine it is the wave that rises to 1 at [[π|2]], falls to −1 at [[3π|2]] and repeats every 2π.
3. Slide a horizontal line from the bottom of the graph to the top and watch for any height where it touches two or more points.
4. If it ever does, write the proof as a pair: two inputs with one shared output, such as sin([[π|6]]) = sin([[5π|6]]) = [[1|2]]. The function is not a one-to-one function, so on that domain it has no inverse function.
5. To repair a smooth wave like sine, keep a stretch of inputs with no turn inside it that still reaches every output. For sine that stretch is the restricted domain [−[[π|2]], [[π|2]]].

## Watch Out

Cutting sine to [0, π], the top half of the circle, because it looks like a natural half. On [0, π] sine climbs and then falls, so sin([[π|6]]) = sin([[5π|6]]) = [[1|2]] still repeats, and it never reaches a negative height. Sine's piece is the right half of the circle, from the bottom to the top: [−[[π|2]], [[π|2]]]. Say it to yourself: sine climbs the right side.

## Diagrams

![The graph of y = sin x for x from 0 to 4π, solid, beside y = 0.5, dashed.](./assets/diagrams/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse-picture-1.svg)

## Connections

- **Interactive lesson:** [Why a trig function needs its domain cut before it can have an inverse on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md)
- **Next in unit:** [The inverse sine](./the-inverse-sine.md)
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Using the horizontal line test to decide whether an inverse exists
- **Builds on:** [Restricting a domain so an inverse exists](../../college-algebra/inverse-functions/restricting-a-domain-so-an-inverse-exists.md) — Cutting the domain so the function becomes one-to-one
- **Comes back in:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Using sine on its restricted domain only
- **Comes back in:** [The inverse cosine](../../trigonometry/inverse-trigonometric-functions/the-inverse-cosine.md) — Cutting cosine to a domain where it is one-to-one
