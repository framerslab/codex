---
id: c3093c3f-b0a8-5f0b-82b4-508751027c14
slug: change-of-base
title: Change of base
summary: 'Many calculators have keys for only two bases: LOG for base 10 and LN for base e.'
extractiveSummary: 'Many calculators have keys for only two bases: LOG for base 10 and LN for base e.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - properties-of-logarithms
tags:
- college-algebra
- distilled-summary
- mathematics
- properties-of-logarithms
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/properties-of-logarithms/expanding-and-condensing
  - college-algebra/properties-of-logarithms/the-power-rule
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Change of base

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Properties of logarithms on [Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/change-of-base/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/change-of-base.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Many calculators have keys for only two bases: LOG for base 10 and LN for base e. To find a logarithm in a base that has no key of its own, divide: log_{b} x = [[log x|log b]] = [[ln x|ln b]]. It is like converting a distance in miles to kilometers with one fixed factor: every logarithm in base b is a logarithm in base 10 times the same number, [[1|log b]]. The base b is positive and not 1, so log b is not 0, and the input x is positive.

## Core Rule

For a > 0, a ≠ 1, b > 0, b ≠ 1 and x > 0: log_{b} x = [[log_{a} x|log_{a} b]]; in particular log_{b} x = [[log x|log b]] = [[ln x|ln b]].

## Key Steps

1. Write the logarithm of the input over the logarithm of the base, both in base 10 or both in base e.
2. Compute both with the LOG key or both with the LN key, and divide.
3. Round only at the end.
4. Check by raising the base to the answer: b^{answer} should give back the input, approximately.

## Watch Out

Turning the quotient of logarithms into the logarithm of a quotient. [[log x|log b]] is log_{b} x, which in general is not log ([[x|b]]).

## Diagrams

![A table of the inputs b and the outputs log_b 50: 2 gives 5.6439, 3 gives 3.5609, 5 gives 2.4307, 6 gives 2.1833 and 10 gives 1.699.](./assets/diagrams/change-of-base-picture-1.svg)

## Connections

- **Interactive lesson:** [Change of base on Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/change-of-base/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/change-of-base.md)
- **Previous in unit:** [Expanding and condensing](./expanding-and-condensing.md)
- **Builds on:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Bringing the exponent down with the power rule
- **Builds on:** [Common and natural logarithms](../../college-algebra/logarithmic-functions/common-and-natural-logarithms.md) — Using the base-10 and base-e keys
