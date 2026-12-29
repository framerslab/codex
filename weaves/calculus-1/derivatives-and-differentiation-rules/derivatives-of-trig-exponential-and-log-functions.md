---
id: 8c7d4687-7a81-56b1-b109-d7163826fa0e
slug: derivatives-of-trig-exponential-and-log-functions
title: Trig, exponential, and log derivatives
summary: Trigonometric, exponential, and logarithmic functions describe waves, compounding growth, and
  decibel or pH scales, and each family has a remarkably compact derivative.
extractiveSummary: Trigonometric, exponential, and logarithmic functions describe waves, compounding growth,
  and decibel or pH scales, and each family has a remarkably compact derivative.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - derivatives-and-differentiation-rules
tags:
- calculus-1
- derivatives-and-differentiation-rules
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Trig, exponential, and log derivatives

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Derivatives and differentiation rules on [Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Trigonometric, exponential, and logarithmic functions describe waves, compounding growth, and decibel or pH scales, and each family has a remarkably compact derivative. Picture an account compounding continuously at a 100% annual rate: at every instant, the rate at which new dollars flow into the balance equals the balance on hand, so doubling the balance doubles its instantaneous growth speed. That everyday balance-equals-growth-rate property is why the natural exponential e^{x} is its own derivative (its height and its steepness are always equal), while its inverse, the natural logarithm ln x, has derivative [[1|x]]. In radians, the slope of sin x at every point equals cos x, and the slope of cos x equals −sin x.

## Core Rule

(sin x)' = cos x, (cos x)' = −sin x, (tan x)' = sec² x, (cot x)' = −csc² x, (sec x)' = sec x tan x, (csc x)' = −csc x cot x (x in radians, where defined). (e^{x})' = e^{x}, (a^{x})' = a^{x} ln a (a > 0), (ln x)' = [[1|x]] (x > 0), (log_{a} x)' = [[1|x ln a]] (x > 0, a > 0, a ≠ 1).

## Key Steps

1. Confirm the variable is in the exponent (a^{x}) rather than the base (x^{a}) before picking the exponential rule over the Power Rule.
2. For logarithms (x > 0), identify the base: apply [[1|x]] for the natural logarithm ln x (base e), or [[1|x ln a]] for log_{a} x (with a > 0 and a ≠ 1).
3. Match each of the six trig functions to its derivative, placing a minus sign on the three c-functions (cos, cot, and csc).
4. Combine with the Product and Quotient Rules whenever trig, exponential, or log factors multiply or divide.

## Watch Out

Using the Power Rule on e^{x} or 3^{x}, writing x · e^{x − 1} or x · 3^{x − 1}. The Power Rule applies to x^{n} with a variable base and a constant exponent, whereas the exponential rule (a^{x})' = a^{x} ln a applies directly when a fixed positive base a > 0 is raised to x. As a preview for the next lesson, composite exponents a^{g(x)} use the Chain Rule, and variable-base-and-exponent expressions such as x^{x} (for x > 0) can be handled either by rewriting x^{x} = e^{x ln x} and applying the Chain and Product Rules directly (giving x^{x}(ln x + 1)) or by using logarithmic differentiation.

## Diagrams

![The graph of y = sin x for x from −π to 2π, solid, beside y = cos x, dashed, with the key points marked.](./assets/diagrams/derivatives-of-trig-exponential-and-log-functions-picture-1.svg)

## Connections

- **Interactive lesson:** [Trig, exponential, and log derivatives on Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md)
- **Previous in unit:** [Power, product, and quotient rules](./power-product-and-quotient-rules.md)
- **Next in unit:** [Chain Rule and implicit derivatives](./the-chain-rule-and-implicit-differentiation.md)
- **Builds on:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Combining trig, exponential, and logarithmic derivatives with product and quotient rules.
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Using base e so the exponential function's height and slope match identically.
- **Builds on:** [Common and natural logarithms](../../college-algebra/logarithmic-functions/common-and-natural-logarithms.md) — Differentiating natural logarithm ln x as 1/x.
- **Comes back in:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Applying the Chain Rule across composite trig, exponential, logarithmic, and inverse functions.
