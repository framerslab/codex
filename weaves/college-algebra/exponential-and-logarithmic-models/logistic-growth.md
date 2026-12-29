---
id: b94653b9-3618-5efc-88fb-f3908ae24bcd
slug: logistic-growth
title: Logistic growth
summary: 'A real population cannot keep growing exponentially forever: a pond holds only so many fish,
  a town only so many people who can hear a rumor.'
extractiveSummary: 'A real population cannot keep growing exponentially forever: a pond holds only so
  many fish, a town only so many people who can hear a rumor.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-models
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-models
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-models/an-exponential-model-in-base-e
  - college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Logistic growth

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic models on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/logistic-growth/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/logistic-growth.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A real population cannot keep growing exponentially forever: a pond holds only so many fish, a town only so many people who can hear a rumor. **Logistic growth** slows as it nears a ceiling, the **carrying capacity** c, and when it starts far below that ceiling it begins almost exponentially, tracing an S-shaped curve. The model is P(t) = [[c|1 + ae^{−bt}]] with c, a and b positive. It is like a rumor in a school: few people know it at first, so it spreads slowly; it spreads fastest when many know it and many have not heard it; and it slows as fewer people are left to hear it.

## Core Rule

P(t) = [[c|1 + ae^{−bt}]] with c, a, b > 0: P(0) = [[c|1 + a]], P(t) → c as t grows, and P(t) = [[c|2]] at t = [[ln a|b]], a time after the start when a > 1; when a ≤ 1 the model starts at or above half its capacity and its growth only slows.

## Key Steps

1. Read c, the carrying capacity, from the top of the fraction.
2. Find a from the start: a = [[c|P(0)]] − 1.
3. To find P at a time, substitute and compute.
4. To find the time P reaches a value, first check it can be reached (for t ≥ 0, from P(0) up to but not including c), then solve for e^{−bt} and take ln.

## Watch Out

Letting a logistic model grow past its capacity. P(t) stays below c for every t when it starts below c: a pond that holds 4,000 fish never holds 4,500 in this model.

## Diagrams

![A table of the inputs t and the outputs P(t): 0 gives 100, 2 gives 185, 4 gives 299, 6 gives 413, 8 gives 498 and 12 gives 576.](./assets/diagrams/logistic-growth-picture-1.svg)

## Connections

- **Interactive lesson:** [Logistic growth on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/logistic-growth/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/logistic-growth.md)
- **Previous in unit:** [Newton's Law of Cooling](./newton-s-law-of-cooling.md)
- **Next in unit:** [An exponential model in base e](./an-exponential-model-in-base-e.md)
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Recognizing early logistic growth as exponential growth in base e
- **Builds on:** [Take a logarithm of both sides](../../college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md) — Solving for the time with a logarithm
- **Comes back in:** [Choosing a model for data](../../college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data.md) — Recognizing logistic growth that levels off at a ceiling
