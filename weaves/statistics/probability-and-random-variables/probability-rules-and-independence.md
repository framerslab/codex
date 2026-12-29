---
id: b1cd69da-bac2-5903-bc2d-0c11b06550e4
slug: probability-rules-and-independence
title: Probability rules and independence
summary: Picture a square floor of area 1 with two painted regions, one for event A and one for event
  B, that can overlap by any amount (or not at all).
extractiveSummary: Picture a square floor of area 1 with two painted regions, one for event A and one
  for event B, that can overlap by any amount (or not at all).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - probability-and-random-variables
tags:
- distilled-summary
- mathematics
- probability-and-random-variables
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
  - statistics/probability-and-random-variables/random-variables-binomial-and-poisson
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Probability rules and independence

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Probability and random variables on [Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/probability-rules-and-independence/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/probability-rules-and-independence.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a square floor of area 1 with two painted regions, one for event A and one for event B, that can overlap by any amount (or not at all). **Probability** assigns each event a number from 0 to 1 representing its long-run share across independent trials that each give the event the same probability: the fraction of the floor covered by its region. To find the area covered by A or B, the **general addition rule** adds both areas and subtracts their overlap so the shared patch is not counted twice. For **independence**, picture A painted as vertical stripes across the full height of the floor and B as horizontal stripes across the full width: when P(A) > 0, the horizontal B stripes cover the exact same fraction of the vertically striped A region as they do of the whole floor, so learning that A happened does not change the chance of B; for all cases (including P(A) = 0), independence is defined by P(A ∩ B) = P(A) · P(B).

## Core Rule

For any events A and B: 0 ≤ P(A) ≤ 1, P(S) = 1, **complement** P(A^{c}) = 1 − P(A), and **addition rule** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Under the **Law of Large Numbers**, when an event has the same probability p on every trial, its relative frequency over many independent trials approaches p; on a finite sample space where every elementary outcome has positive probability, 0 means impossible and 1 means certain, whereas in general (including continuous models) a nonempty event can have probability 0 with long-run frequency 0. Events A and B are **mutually exclusive (disjoint)** if A ∩ B = ∅ (they share no outcomes, which implies P(A ∩ B) = 0), and **independent** if and only if P(A ∩ B) = P(A) · P(B) (which is equivalent to P(B | A) = P(B) whenever P(A) > 0, and still applies when P(A) = 0 even though P(B | A) is undefined). For three or more events, **mutual independence** requires that every subset of two or more events satisfies the product rule (pairwise independence alone does not justify P(A ∩ B ∩ C) = P(A) · P(B) · P(C)).

## Key Steps

1. List or count the sample space S using the multiplication or addition principle; when exact counting is impractical, simulate many independent trials to estimate event probabilities (keeping in mind that simulation estimates probabilities and can miss rare possible outcomes).
2. For 'not A', apply the complement rule P(A^{c}) = 1 − P(A); for 'at least one', take the complement of 'none' using P(at least one) = 1 − P(none).
3. For 'A or B', check whether A and B can occur together; always subtract P(A ∩ B) if overlap is possible.
4. For 'A and B', use the product rule P(A ∩ B) = P(A) · P(B) only after verifying that A and B are independent. For three or more events (such as A, B, and C), mutual independence (every subset of two or more events has joint probability equal to the product of its individual probabilities) guarantees P(A ∩ B ∩ C) = P(A) · P(B) · P(C); pairwise independence alone does not guarantee the three-factor product, and conversely the three-factor product equality can hold for a single triple intersection even when the events are not mutually independent.
5. Verify every answer stays inside [0, 1], and verify that disjoint regions covering the entire sample space sum to 1 (while disjoint regions covering a subset sum to the probability of their union).

## Watch Out

Confusing 'mutually exclusive (disjoint)' with 'independent'. If two events with positive probability cannot happen together (P(A ∩ B) = 0 while P(A) > 0 and P(B) > 0), they are DEPENDENT because P(A ∩ B) = 0 ≠ P(A) · P(B) and knowing A occurred drops B's chance to 0 (though the overall dependence need not be strong when both probabilities are very small).

## Diagrams

![Probability rectangle for News (0.40) and Sports (0.35): overlap 0.14 equals 0.40 × 0.35.](./assets/diagrams/probability-rules-and-independence-picture-1.svg)

## Connections

- **Interactive lesson:** [Probability rules and independence on Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/probability-rules-and-independence/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/probability-rules-and-independence.md)
- **Next in unit:** [Conditional probability and Bayes](./conditional-probability-and-bayes-theorem.md)
- **Builds on:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Reading joint and marginal probabilities from a 2x2 table of disjoint event regions.
- **Comes back in:** [Conditional probability and Bayes](../../statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md) — Multiplying P(A) by P(B | A) for dependent stages instead of assuming independence.
- **Comes back in:** [Random variables, binomial and Poisson](../../statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md) — Multiplying independent trial probabilities across n fixed binomial steps.
