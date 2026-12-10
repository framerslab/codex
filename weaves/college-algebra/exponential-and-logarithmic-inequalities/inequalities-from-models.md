---
id: 4314d59e-be21-5c21-9420-b57e5461a1e0
slug: inequalities-from-models
title: Inequalities from models
summary: Questions such as “when is the balance above $3,000?” or “how long does at least 10 kg remain?”
  are inequalities.
extractiveSummary: Questions such as “when is the balance above $3,000?” or “how long does at least 10
  kg remain?” are inequalities.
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
  - college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Inequalities from models

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic inequalities on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Questions such as “when is the balance above $3,000?” or “how long does at least 10 kg remain?” are inequalities. Write the model, write the condition as an inequality, solve it as in the last two lessons, and then read the answer in the setting of the problem: in these models t is the time since the start, so t ≥ 0, and when a quantity changes only at each year-end and the question asks about year-ends or completed years, the answer is a set of whole numbers of years: the question says whether it wants the first of them, the last or all of them, and there may be none. It is like setting an alarm for when a cake has baked long enough: the recipe gives a boundary time, and what you want is every time from then on.

## Core Rule

To answer a “when” or “how long” question about a model: write the condition as an inequality, solve it with the base and sign rules of this unit, and keep only the values the setting allows.

## Key Steps

1. Write the model and what each letter stands for, with its unit.
2. Write the condition as an inequality: above, below, at least or at most.
3. Solve: isolate the power or the logarithm, then compare exponents, take a logarithm, or rewrite as a power.
4. Keep only the values the setting allows, such as t ≥ 0. When only whole periods count, keep the whole numbers that satisfy the exact inequality, and take the least or the greatest of them if the question asks for it.
5. Check in the original model: the boundary value where the setting allows it, and an allowed value on each side. The exact solution set decides which whole number is the least or the greatest; checking it and its neighbor (the allowed whole number before the least, or after the greatest) confirms the reading. Where no allowed value lies on one side, as before t = 0, the domain restriction is the check on that side.

## Watch Out

Giving the boundary and stopping. The boundary t = [[ln 1.5|ln 1.04]] ≈ 10.34 years is where the two sides are equal, and the question asks when the balance is above the level. With interest added once a year, that first happens after 11 years; rounding 10.34 down to 10 names a year when the balance, about $2,960, is still below $3,000.

## Connections

- **Interactive lesson:** [Inequalities from models on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-inequalities/inequalities-from-models.md)
- **Previous in unit:** [Logarithmic inequalities](./logarithmic-inequalities.md)
- **Builds on:** [Exponential inequalities with logarithms](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms.md) — Solving the condition with the methods of the last two lessons
- **Builds on:** [Logarithmic inequalities](../../college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md) — Rewriting a logarithm condition as a comparison with a power
- **Builds on:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Modeling a balance that grows by a percent a year as repeated multiplication by 1 + rate
