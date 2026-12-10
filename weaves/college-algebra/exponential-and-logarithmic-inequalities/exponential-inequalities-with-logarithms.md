---
id: 6522ad78-13b4-5045-b6c8-bb6d78b62841
slug: exponential-inequalities-with-logarithms
title: Exponential inequalities with logarithms
summary: When the two sides are positive and have no convenient common base, take a logarithm of both
  sides.
extractiveSummary: When the two sides are positive and have no convenient common base, take a logarithm
  of both sides.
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
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  - college-algebra/properties-of-logarithms/the-power-rule
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities
  - college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Exponential inequalities with logarithms

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic inequalities on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When the two sides are positive and have no convenient common base, take a logarithm of both sides. The natural logarithm is an increasing function, so for positive numbers it keeps the order: the larger number has the larger logarithm. From 5^{x} > 20 it follows that x · ln 5 > ln 20, and dividing both sides by ln 5, which is positive, gives x > [[ln 20|ln 5]] ≈ 1.861. Watch the sign of what you divide by: the logarithm of a number between 0 and 1 is negative, and dividing an inequality by a negative number reverses it. It is like measuring two plants with a ruler marked in different units: the numbers change, and the taller plant still reads taller.

## Core Rule

For positive p and q: p < q exactly when ln p < ln q, and likewise with ≤. The same is true of a logarithm with any base above 1. Multiplying or dividing both sides of an inequality by a negative number reverses its direction, and ln c is negative exactly when 0 < c < 1.

## Key Steps

1. Isolate the power on one side; dividing by a positive number keeps the direction and dividing by a negative number reverses it.
2. If the other side is 0 or negative, decide by the sign: a power of a positive base is positive.
3. Otherwise take ln of both sides and bring the exponent down with the power rule. When both sides hold powers and are positive, take ln of each side, write the logarithm of each product as a sum, and collect the terms with the variable.
4. In this lesson the exponent is linear, so what is left is a linear inequality. Collect the terms with the variable on one side and the numbers on the other, then divide both sides by the coefficient of the variable, reversing the direction if that coefficient is negative. If the variable cancels, the statement that is left is true for every allowed value or for none.
5. Check: if the answer has a boundary value, the two sides should be equal there; then test one allowed value on each side of it in the original inequality. Where no allowed value lies on one side of it, the domain is the check on that side. An answer decided by the sign alone is checked by the sign argument.

## Watch Out

Dividing by the logarithm of a number between 0 and 1 without reversing the inequality. ln 0.8 is negative, so from t · ln 0.8 < ln 0.5 the next line is t > [[ln 0.5|ln 0.8]], with the direction reversed. Keeping the direction would give t < [[ln 0.5|ln 0.8]] ≈ 3.106, and that fails at t = 1, where 0.8¹ = 0.8 is not below 0.5.

## Connections

- **Interactive lesson:** [Exponential inequalities with logarithms on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms.md)
- **Previous in unit:** [Exponential inequalities with one base](./exponential-inequalities-with-one-base.md)
- **Next in unit:** [Logarithmic inequalities](./logarithmic-inequalities.md)
- **Builds on:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Using that the logarithm with base above 1 is increasing
- **Builds on:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Bringing the exponent down as a factor
- **Comes back in:** [Inequalities from models](../../college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models.md) — Solving the condition with the methods of the last two lessons
