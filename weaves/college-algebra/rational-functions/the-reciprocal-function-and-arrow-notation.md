---
id: 67c96abf-0f14-5c04-b964-ea184f8efe8b
slug: the-reciprocal-function-and-arrow-notation
title: The reciprocal function and arrow notation
summary: Picture a trip of 1 mile.
extractiveSummary: Picture a trip of 1 mile.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - rational-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- rational-functions
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/the-domain-of-a-rational-function
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# The reciprocal function and arrow notation

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a trip of 1 mile. Travel at x miles per hour and the trip takes 1 ÷ x hours. At 2 miles per hour it takes [[1|2]] hour. At 100 miles per hour it takes [[1|100]] hour: tiny, but never zero. Now slow down. At [[1|2]] mile per hour it takes 2 hours. At [[1|100]] mile per hour it takes 100 hours. At 0 miles per hour you never arrive, so there is no answer at all. The rule "give back 1 divided by the input" is the reciprocal function, f(x) = [[1|x]]. Arrow notation is shorthand for sentences such as "as the speed shrinks toward 0, the time grows without end."

## Core Rule

The reciprocal function is f(x) = [[1|x]]. Its domain and its range are both (−∞, 0) ∪ (0, ∞): every real number except 0. Near zero: as x → 0^{+}, f(x) → ∞, and as x → 0^{−}, f(x) → −∞. Far away: as x → ∞, f(x) → 0, and as x → −∞, f(x) → 0. In arrow notation the arrow reads "approaches" or "goes to", a raised + means from the right, and a raised − means from the left.

## Key Steps

1. Cross out x = 0. The division 1 ÷ 0 has no value, so the graph has no point on the y-axis.
2. Plot three anchor points on the right: ([[1|2]], 2), (1, 1) and (2, [[1|2]]).
3. Plot the matching points on the left by switching both signs: (−[[1|2]], −2), (−1, −1) and (−2, −[[1|2]]). A negative input gives the same size of output with a minus sign.
4. Near zero, test inputs closer and closer to 0 from each side. From the right the outputs climb without bound. From the left they drop without bound.
5. Far away, test inputs of larger and larger size. The outputs close in on 0, from above on the right and from below on the left.

## Watch Out

The most common mistake is running the two behaviors together: thinking a small input gives a small output, or writing "as x → 0, f(x) → 0". It is the reverse. Inputs near 0 give outputs far from 0, and inputs far from 0 give outputs near 0. Before you write any arrow statement, plug in one test number, such as 0.01 or 1000, and look at both the size and the sign of the answer.

## Diagrams

![The graph of y = 1/x for x from −5 to 5, with the asymptotes marked.](./assets/diagrams/the-reciprocal-function-and-arrow-notation-picture-1.svg)

## Connections

- **Interactive lesson:** [The reciprocal function and arrow notation on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation.md)
- **Next in unit:** [The domain of a rational function](./the-domain-of-a-rational-function.md)
- **Comes back in:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Using that dividing by a tiny number gives a huge output
- **Comes back in:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Using that 1/x goes to 0 for huge x
