---
id: a54f8340-55d6-5860-8799-1f4ae3ef3a2b
slug: logarithmic-inequalities
title: Logarithmic inequalities
summary: A **logarithmic inequality** has the variable inside a logarithm, as in log_{2} x < 3.
extractiveSummary: A **logarithmic inequality** has the variable inside a logarithm, as in log_{2} x <
  3.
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
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Logarithmic inequalities

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic inequalities on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **logarithmic inequality** has the variable inside a logarithm, as in log_{2} x < 3. Two things have to hold. First, a logarithm is defined only for a positive input, so x > 0. Second, log_{2} is an increasing function and 3 = log_{2} 8, so log_{2} x < log_{2} 8 exactly when x < 8. Together: 0 < x < 8. It is like a fairground ride with a height limit and a minimum age: a rider has to meet both conditions, and meeting one is not enough.

## Core Rule

For b > 1 and positive u and v: log_{b} u < log_{b} v exactly when u < v. So log_{b} u < c exactly when 0 < u < b^{c}, and log_{b} u > c exactly when u > b^{c}. For 0 < b < 1 the comparisons between u and v, and between u and b^{c}, reverse. In every case each input of a logarithm must be positive.

## Key Steps

1. Write the domain conditions: every input of a logarithm must be positive.
2. Arrange the inequality as one logarithm compared with a number, or as two logarithms with the same base compared with each other.
3. Replace it by the comparison of the inputs, or of the input with the power b^{c}: keep the direction when b > 1 and reverse it when 0 < b < 1.
4. Solve, and keep only the values that also meet the domain conditions.

## Watch Out

Dropping the domain condition. log_{2} x < 3 is not solved by x < 8 alone: 0 and the negative numbers are below 8, and log_{2} has no value at any of them. The solution is 0 < x < 8.

## Connections

- **Interactive lesson:** [Logarithmic inequalities on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md)
- **Previous in unit:** [Exponential inequalities with logarithms](./exponential-inequalities-with-logarithms.md)
- **Next in unit:** [Inequalities from models](./inequalities-from-models.md)
- **Builds on:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Requiring every logarithm's input to be positive
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Reading the logarithm as the inverse of the exponential
- **Builds on:** [Exponential inequalities with one base](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-one-base.md) — Reversing the order for a base between 0 and 1
- **Comes back in:** [Inequalities from models](../../college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models.md) — Rewriting a logarithm condition as a comparison with a power
