---
id: 145b636b-6e62-54db-be65-bdf34dd88dea
slug: rewrite-both-sides-with-one-base
title: Rewrite both sides with one base
summary: Some exponential equations can be solved by writing both sides as powers of the same base.
extractiveSummary: Some exponential equations can be solved by writing both sides as powers of the same
  base.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-equations
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-equations
- mathematics
- quarry-school
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Rewrite both sides with one base

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic equations on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Some exponential equations can be solved by writing both sides as powers of the same base. In 2^{x + 1} = 32, the right side is 2⁵, so 2^{x + 1} = 2⁵, and the exponents must be equal: x + 1 = 5, so x = 4. It works because an exponential function b^{x} with a positive base other than 1 never takes the same value twice, like a staircase that only climbs: two steps at the same height must be the same step.

## Core Rule

For b > 0 and b ≠ 1: b^{u} = b^{v} exactly when u = v.

## Key Steps

1. Write each side as a power of one base, using (b^{m})^{n} = b^{mn}.
2. Set the exponents equal.
3. Solve the resulting equation.
4. Check by putting the answer back into the original equation.

## Watch Out

Setting the bases equal, or comparing exponents of different bases. 4^{x} = 8^{x − 1} does not give x = x − 1; rewrite both sides with base 2 first.

## Diagrams

![The graph of y = 2^x for x from −1 to 6.](./assets/diagrams/rewrite-both-sides-with-one-base-picture-1.svg)

## Connections

- **Interactive lesson:** [Rewrite both sides with one base on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base.md)
- **Next in unit:** [Take a logarithm of both sides](./take-a-logarithm-of-both-sides.md)
- **Comes back in:** [Exponential inequalities with one base](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base.md) — Writing both sides as powers of one base and comparing the exponents
