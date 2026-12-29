---
id: 4aefe776-29e4-5e0a-88d6-1fae3777579f
slug: integration-by-u-substitution
title: Integration by u-substitution
summary: Converting a whole receipt from euros to dollars once up front is easier than translating each
  item back and forth.
extractiveSummary: Converting a whole receipt from euros to dollars once up front is easier than translating
  each item back and forth.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - integration-and-the-fundamental-theorem
tags:
- calculus-1
- distilled-summary
- integration-and-the-fundamental-theorem
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
  - calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing
  - calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Integration by u-substitution

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Integration and the Fundamental Theorem on [Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Converting a whole receipt from euros to dollars once up front is easier than translating each item back and forth. **u-substitution** does the same for integrals of composite functions: you rename the inner expression u = g(x) and replace g'(x) dx with du, turning a tangled integral into a simpler one in u by running the Chain Rule in reverse.

## Core Rule

When g is continuously differentiable on the interval and f is continuous on an interval containing the range of g (with u = g(x), du = g'(x) dx): indefinite u-substitution gives ∫ f(g(x)) g'(x) dx = F(g(x)) + C whenever F' = f (evaluating ∫ f(u) du = F(u) + C and substituting back u = g(x)); definite u-substitution gives ∫_{a}^{b} f(g(x)) g'(x) dx = ∫_{g(a)}^{g(b)} f(u) du. On [−a, a]: continuous odd f integrates to 0; continuous even f integrates to 2 ∫_{0}^{a} f(x) dx.

## Key Steps

1. Select u = g(x) as an inner expression whose derivative matches another factor up to a constant.
2. Differentiate to write du = g'(x) dx and isolate the piece multiplying dx.
3. Translate the entire integrand into u and du; if leftover x-factors remain, express them directly in terms of u (or solve u = g(x) for x on intervals where g is one-to-one, splitting into separate branches if needed).
4. Convert definite limits to u = g(a) and u = g(b) (or, for indefinite integrals, replace u with g(x) at the end and add + C).

## Watch Out

Pulling a factor that depends on the integration variable across the integral sign (such as writing ∫ √{x² + 1} dx = [[1|2x]] ∫ √{u} du with u = x² + 1): only factors independent of the variable of integration can factor outside an integral (so a parameter independent of the integration variable can come out, whereas here [[1|2x]] cannot come outside ∫ √{u} du because x depends on u on each branch).

## Diagrams

![A function machine: ∫ (x² + 3)⁴ · 2x dx goes in, the rule is u = x² + 3, du = 2x dx, and ∫ u⁴ du comes out.](./assets/diagrams/integration-by-u-substitution-picture-1.svg)

## Connections

- **Interactive lesson:** [Integration by u-substitution on Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution.md)
- **Previous in unit:** [Fundamental Theorem of Calculus](./the-fundamental-theorem-of-calculus.md)
- **Next in unit:** [Areas and volumes by slicing](./area-between-curves-and-volumes-by-slicing.md)
- **Builds on:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Reversing the Chain Rule by substituting u = g(x) and du = g'(x) dx.
- **Builds on:** [Fundamental Theorem of Calculus](../../calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md) — Evaluating definite u-substitutions directly at transformed bounds g(a) and g(b).
- **Comes back in:** [Slope fields and separable ODEs](../../calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations.md) — Integrating separated expressions such as 1/y and 1/(T − T_env) with linear u-substitution.
