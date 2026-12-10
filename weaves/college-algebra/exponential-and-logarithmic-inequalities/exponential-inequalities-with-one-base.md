---
id: f658af9a-7ab3-5a42-bd72-004e76021a29
slug: exponential-inequalities-with-one-base
title: Exponential inequalities with one base
summary: An **exponential inequality** has the variable in an exponent, as in 2^{x} > 8.
extractiveSummary: An **exponential inequality** has the variable in an exponent, as in 2^{x} > 8.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-inequalities
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-inequalities
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms
  - college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Exponential inequalities with one base

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic inequalities on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An **exponential inequality** has the variable in an exponent, as in 2^{x} > 8. Because 8 = 2³ and 2^{x} grows as x grows, 2^{x} is above 2³ exactly when x is above 3, so the solution is x > 3. With a base between 0 and 1 the powers shrink as x grows, and the direction turns around: ([[1|2]])^{x} < [[1|8]] exactly when x > 3. It is like a colony that grows smoothly and doubles every hour: it is above 8 times its starting size once more than 3 hours have passed, and at no time before that. A sample that decays smoothly and halves every hour runs the other way: it is below one eighth of its start once more than 3 hours have passed.

## Core Rule

For b > 1: b^{u} < b^{v} exactly when u < v, and b^{u} ≤ b^{v} exactly when u ≤ v. For 0 < b < 1: b^{u} < b^{v} exactly when u > v, and b^{u} ≤ b^{v} exactly when u ≥ v.

## Key Steps

1. Write both sides as powers of one base b, with b > 0 and b ≠ 1.
2. Compare the exponents: keep the direction of the inequality when b > 1, and reverse it when 0 < b < 1.
3. Solve the inequality between the exponents.
4. Check: the exponents in this lesson are linear, so when their coefficients of x differ the answer has one boundary value. The two sides should be equal there; then test one allowed value on each side of it in the original inequality. Where no allowed value lies on one side of it, the domain is the check on that side. If the variable cancels when the exponents are compared, the statement that is left is true for every value the exponents allow, or false for all of them.

## Watch Out

Keeping the direction of the inequality with a base between 0 and 1. The powers of such a base fall as the exponent rises, so the direction reverses when the exponents are compared: ([[1|2]])^{x} < [[1|8]] gives x > 3. The answer x < 3 fails at x = 2, where ([[1|2]])² = [[1|4]] is larger than [[1|8]].

## Connections

- **Interactive lesson:** [Exponential inequalities with one base on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base.md)
- **Next in unit:** [Exponential inequalities with logarithms](./exponential-inequalities-with-logarithms.md)
- **Builds on:** [Rewrite both sides with one base](../../college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base.md) — Writing both sides as powers of one base and comparing the exponents
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Reading growth from a base above 1 and decay from a base between 0 and 1
- **Comes back in:** [Logarithmic inequalities](../../college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md) — Reversing the order for a base between 0 and 1
