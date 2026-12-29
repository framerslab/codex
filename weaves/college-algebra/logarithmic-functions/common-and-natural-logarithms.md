---
id: 344c2a73-1c60-5529-8455-3481490b0e5a
slug: common-and-natural-logarithms
title: Common and natural logarithms
summary: Two bases are used so often that they have their own names and their own calculator keys.
extractiveSummary: Two bases are used so often that they have their own names and their own calculator
  keys.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - logarithmic-functions
tags:
- college-algebra
- distilled-summary
- logarithmic-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  - college-algebra/properties-of-logarithms/change-of-base
  - college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e
  - calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Common and natural logarithms

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Logarithmic functions on [Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/common-and-natural-logarithms/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/common-and-natural-logarithms.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two bases are used so often that they have their own names and their own calculator keys. The **common logarithm** has base 10 and is written log x with no base shown: log 1,000 = 3. The **natural logarithm** has base e ≈ 2.718 and is written ln x: ln e = 1. They are like the two most-used tools on a workbench, kept within reach while the others stay in the drawer: a calculator's LOG key gives log x and its LN key gives ln x.

## Core Rule

log x = log_{10} x and ln x = log_{e} x, each for x > 0. For every real x, log 10^{x} = x and ln e^{x} = x; for x > 0, 10^{log x} = x and e^{ln x} = x.

## Key Steps

1. Read log with no base as base 10, and ln as base e.
2. For an input that is a power of the base, read the exponent: log 10⁴ = 4, ln e^{−2} = −2.
3. Otherwise use the LOG or LN key.
4. Check by raising the base to the answer: 10^{answer} or e^{answer} should give back the input.

## Watch Out

Reading log x as base e, or ln x as base 10. In this unit log with no base is base 10 and ln is base e: log 100 = 2, but ln 100 ≈ 4.605.

## Diagrams

![A table of the inputs x and the outputs log x: 0.01 gives −2, 0.1 gives −1, 1 gives 0, 10 gives 1 and 100 gives 2.](./assets/diagrams/common-and-natural-logarithms-picture-1.svg)

## Connections

- **Interactive lesson:** [Common and natural logarithms on Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/common-and-natural-logarithms/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/common-and-natural-logarithms.md)
- **Previous in unit:** [Values you can find without a calculator](./values-you-can-find-without-a-calculator.md)
- **Next in unit:** [The logarithmic function, its domain and its graph](./the-logarithmic-function-its-domain-and-its-graph.md)
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Using the number e as a base
- **Builds on:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Applying the exact-value facts with base 10 or e
- **Comes back in:** [Change of base](../../college-algebra/properties-of-logarithms/change-of-base.md) — Using the base-10 and base-e keys
- **Comes back in:** [An exponential model in base e](../../college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e.md) — Using e raised to ln b to give back b
- **Comes back in:** [Trig, exponential, and log derivatives](../../calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md) — Differentiating natural logarithm ln x as 1/x.
