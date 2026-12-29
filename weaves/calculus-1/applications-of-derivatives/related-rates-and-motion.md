---
id: 2e538f50-3a8e-58b1-adff-355131e3fa53
slug: related-rates-and-motion
title: Related rates and motion
summary: 'Picture pulling one end of a taut rope across a pulley: the distance you pull down and the height
  the crate rises are locked together by the rope''s fixed length, so changing one at a certain rate immediately
  fixes the...'
extractiveSummary: 'Picture pulling one end of a taut rope across a pulley: the distance you pull down
  and the height the crate rises are locked together by the rope''s fixed length, so changing one at a
  certain rate immediately fixes the...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - applications-of-derivatives
tags:
- applications-of-derivatives
- calculus-1
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Related rates and motion

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Applications of derivatives on [Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/related-rates-and-motion/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/related-rates-and-motion.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture pulling one end of a taut rope across a pulley: the distance you pull down and the height the crate rises are locked together by the rope's fixed length, so changing one at a certain rate immediately fixes the rate of the other. **Related rates** problems extend that idea, connecting the signed rates of change of two or more linked quantities (such as length, area, volume, or position) by differentiating one shared differentiable relation (such as a geometric, physical, or algebraic equation) with respect to time t. A signed rate such as [[dy|dt]] records both magnitude and direction (a positive rate indicates instantaneous increase, and a negative rate indicates instantaneous decrease), whereas speed |v| is the nonnegative magnitude of velocity. When a ladder slides down a wall, its horizontal base x(t) and vertical height y(t) stay bound by x² + y² = L² at every instant, so their signed rates [[dx|dt]] and [[dy|dt]] stay linked by the Chain Rule. Along a straight line, position s(t) differentiates to velocity v(t) = s'(t) (with speed |v(t)|) and again to acceleration a(t) = v'(t).

## Core Rule

Rectilinear motion: v(t) = s'(t), speed = |v(t)|, a(t) = v'(t) = s''(t). Related rates: when differentiable functions x(t) and y(t) satisfy a differentiable relation F(x(t), y(t)) = C, apply [[d|dt]] implicitly via the Chain Rule before substituting snapshot values into the governing equation at the target instant, then solve for the target rate when its coefficient is nonzero and all other variables and rates appearing in the differentiated equation are known (or eliminated or determined by additional constraints).

## Key Steps

1. Sketch the figure; label changing lengths or angles with variables and fixed lengths with numbers.
2. Write the given rate(s) (with negative signs for decreasing quantities) and the target rate.
3. Write an equation connecting the variables without using snapshot values.
4. Differentiate both sides with respect to t, attaching [[dx|dt]], [[dy|dt]], or [[dr|dt]] via the Chain Rule.
5. Substitute snapshot measurements (finding missing ones from the original equation) and solve for the unknown rate with units.

## Watch Out

Substituting x = 5 into x² + y² = 169 before differentiating, which gives 25 + y² = 169 and forces [[dy|dt]] = 0. Snapshot values belong only after taking [[d|dt]].

## Diagrams

![A right triangle with the angle θ, its opposite side y(t), its adjacent side x(t) and its hypotenuse 13 ft, with the opposite side, adjacent side and hypotenuse highlighted.](./assets/diagrams/related-rates-and-motion-picture-1.svg)

## Connections

- **Interactive lesson:** [Related rates and motion on Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/related-rates-and-motion/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/related-rates-and-motion.md)
- **Next in unit:** [Linearization, Newton, and L'Hopital](./linear-approximation-newtons-method-and-lhopital.md)
- **Builds on:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Differentiating geometric equations implicitly with respect to time t using the Chain Rule.
- **Builds on:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Taking first and second derivatives of position s(t) to obtain velocity and acceleration.
