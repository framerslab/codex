---
id: d6fc93cd-a1aa-5700-9db1-82668cd0506f
slug: slope-fields-and-separable-differential-equations
title: Slope fields and separable ODEs
summary: A **differential equation** relates an unknown function y(x) to one or more of its derivatives
  (this lesson focuses on **first-order** equations involving [[dy|dx]]).
extractiveSummary: A **differential equation** relates an unknown function y(x) to one or more of its
  derivatives (this lesson focuses on **first-order** equations involving [[dy|dx]]).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - differential-equations-intro
tags:
- calculus-1
- differential-equations-intro
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution
  - college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e
  - college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Slope fields and separable ODEs

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Introductory differential equations on [Quarry School](https://quarry.school/courses/calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **differential equation** relates an unknown function y(x) to one or more of its derivatives (this lesson focuses on **first-order** equations involving [[dy|dx]]). An **initial value problem** pairs that rate rule with a starting point y(x₀) = y₀. Visually, a **slope field** draws a short tangent dash at each point (read left to right as x increases) so sketching a solution curve means starting at (x₀, y₀) and following the local slope cues. Even without integrating, you can test any proposed formula by substitution, and you can confirm a constant **equilibrium solution** y = c by checking that the rate is defined and equals 0 for every x along y = c.

## Core Rule

Separable ODE: [[dy|dx]] = f(x) h(y) ⇒ ∫ [[1|h(y)]] dy = ∫ f(x) dx + C on intervals where h(y) ≠ 0, plus constant equilibrium solutions y = c where the original rate is defined and f(x) h(c) = 0 throughout the interval (roots of h(c) = 0, or any constant c if f is identically 0); where uniqueness fails at h(c) = 0, solutions can also join that equilibrium to a nonzero-factor branch (as y = 0 for x ≤ 0 and y = x²/4 for x > 0 does at x = 0 for y' = √{|y|}). Exponential law: [[dy|dt]] = ky with y(t₀) = y₀ ⇒ y(t) = y₀ e^{k(t − t₀)} (y₀ e^{kt} when t₀ = 0). Newton's Law of Cooling (where T_{env} is the constant temperature of the surroundings): [[dT|dt]] = −k(T − T_{env}) with T(t₀) = T₀ ⇒ T(t) = T_{env} + (T₀ − T_{env}) e^{−k(t − t₀)} (T_{env} + (T₀ − T_{env}) e^{−kt} when t₀ = 0).

## Key Steps

1. To verify a candidate solution, differentiate it and check both sides of the ODE plus any initial condition.
2. Check whether [[dy|dx]] factors as f(x) h(y); record all constant equilibrium solutions y = c where the original rate is defined and f(x) h(c) = 0 throughout the interval (roots of h(c) = 0, or every constant c if f is identically 0).
3. On intervals where h(y) ≠ 0, move every y-factor with dy and every x-factor with dx, integrate both sides, and place + C immediately on the x-side.
4. Apply (x₀, y₀) to find the constant and match the correct sign branch when solving for y.

## Watch Out

Choosing the positive square root y = √{x² + 16} when solving y² = x² + C with negative initial value y(0) = −4; the sign of a square-root branch comes from the sign of the expression before squaring evaluated at the initial point (here y(0) = −4 < 0, selecting y = −√{x² + 16}), whereas if the expression starts at 0, its sign alone cannot select a branch.

## Diagrams

![A table of the inputs y and the outputs dy/dx = y − 2: 0 gives −2, 1 gives −1, 2 gives 0, 3 gives 1 and 4 gives 2.](./assets/diagrams/slope-fields-and-separable-differential-equations-picture-1.svg)

## Connections

- **Interactive lesson:** [Slope fields and separable ODEs on Quarry School](https://quarry.school/courses/calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations.md)
- **Builds on:** [Integration by u-substitution](../../calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution.md) — Integrating separated expressions such as 1/y and 1/(T − T_env) with linear u-substitution.
- **Builds on:** [An exponential model in base e](../../college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e.md) — Solving exponential growth and half-life decay models in base e.
- **Builds on:** [Newton's Law of Cooling](../../college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling.md) — Deriving Newton's Law of Cooling from the separable differential equation dT/dt = −k(T − T_env).
