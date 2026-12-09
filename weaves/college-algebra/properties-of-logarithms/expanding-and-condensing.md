---
id: e9bd9a70-688f-501d-9042-9f890d8f6e6d
slug: expanding-and-condensing
title: Expanding and condensing
summary: The three rules work together.
extractiveSummary: The three rules work together.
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
  - college-algebra/properties-of-logarithms/the-product-rule
  - college-algebra/properties-of-logarithms/the-quotient-rule
  - college-algebra/properties-of-logarithms/the-power-rule
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/properties-of-logarithms/change-of-base
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Expanding and condensing

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Properties of logarithms on [Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/expanding-and-condensing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/expanding-and-condensing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The three rules work together. **Expanding** turns one logarithm of a product, quotient or power into a sum and difference of simpler logarithms. **Condensing** runs the other way and gathers several logarithms with one base into a single logarithm. It is like taking a sandwich apart into its layers and stacking the layers back up: every layer has to go back on the right side. Two cautions keep the work honest: every logarithm you write must have a positive input, and expanding or condensing can change where an expression is defined, so state the values of the variables you work with.

## Core Rule

Expand from the outermost operation inward: a quotient with the quotient rule, a product with the product rule, a power of the whole input with the power rule, then the same on each new logarithm. Condense: power rule first (numbers in front become exponents), then product and quotient rules. Every logarithm must have a positive input, and the answer holds for the values of the variables where every logarithm in both forms has a positive input.

## Key Steps

1. State the values of the variables for which every input is positive.
2. To expand: use the rule for the input's outermost operation (quotient, product or power), then repeat on each new logarithm until each input is a single factor.
3. To condense: move each coefficient up as an exponent, then add as products and subtract as quotients, so one logarithm is left with coefficient 1.
4. Check by putting in numbers for the variables at which every logarithm is defined.

## Watch Out

Leaving a coefficient outside while condensing. 2 log x + log y is log (x²y); writing it as 2 log (xy) is wrong in general (the two agree only when y = 1). A number in front belongs only to its own logarithm, so it moves up onto that logarithm's input before anything is combined.

## Connections

- **Interactive lesson:** [Expanding and condensing on Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/expanding-and-condensing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/expanding-and-condensing.md)
- **Previous in unit:** [The power rule](./the-power-rule.md)
- **Next in unit:** [Change of base](./change-of-base.md)
- **Builds on:** [The product rule](../../college-algebra/properties-of-logarithms/the-product-rule.md) — Applying the product rule only to positive factors
- **Builds on:** [The quotient rule](../../college-algebra/properties-of-logarithms/the-quotient-rule.md) — Combining a difference of logarithms as a quotient
- **Builds on:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Moving a coefficient up as an exponent
- **Builds on:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Stating where every logarithm's input is positive
