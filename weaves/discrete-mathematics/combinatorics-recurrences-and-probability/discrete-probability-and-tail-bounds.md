---
id: d1eeb7b4-fed2-51d7-b510-2e3290eded46
slug: discrete-probability-and-tail-bounds
title: Discrete probability and tail bounds
summary: 'Compare flipping a coin 10 times to count heads with rolling a die until the first 6 appears:
  both repeat independent trials with a fixed success probability p, yet the first fixes the number of
  trials (**binomial**)...'
extractiveSummary: 'Compare flipping a coin 10 times to count heads with rolling a die until the first
  6 appears: both repeat independent trials with a fixed success probability p, yet the first fixes the
  number of trials (**binomial**)...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - combinatorics-recurrences-and-probability
tags:
- combinatorics-recurrences-and-probability
- discrete-mathematics
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth
  - discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Discrete probability and tail bounds

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Combinatorics and probability on [Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Compare flipping a coin 10 times to count heads with rolling a die until the first 6 appears: both repeat independent trials with a fixed success probability p, yet the first fixes the number of trials (**binomial**) while the second waits for the first success (**geometric**). **Discrete probability** assigns nonnegative weights summing to 1 across distinct outcomes. When an alarm fires that can be either a true fault or a false alert, narrowing attention to alarm-firing runs computes **conditional probability**, and flipping a monitor's accuracy into the chance of a real fault given an alert uses **Bayes' theorem**. A **random variable** attaches a number to each outcome: its **expectation** E[X] gives its long-run average across independent repetitions, and its **variance** Var(X) measures spread around that average. Finally, a **tail probability** measures the chance that a random outcome crosses an extreme upper threshold P(X ≥ a) or lower threshold P(X ≤ a), and **Markov's** and **Chebyshev's inequalities** bound those extreme tail chances from the mean and variance alone.

## Core Rule

Over a countable sample space (writing ~A for the complement of event A): conditional (P(B) > 0): P(A | B) = [[P(A ∩ B)|P(B)]]; Bayes (P(A) > 0, P(B) > 0): P(A | B) = [[P(B &#124; A)P(A)|P(B)]]. Independence: events A and B are independent iff P(A ∩ B) = P(A)P(B); discrete random variables X and Y are independent iff P(X = x, Y = y) = P(X = x)P(Y = y) for all values x, y. Expectation: E[X] = ∑_{x} x · P(X = x) when E[|X|] = ∑_{x} |x| · P(X = x) < ∞. Linearity: E[X + Y] = E[X] + E[Y] whenever E[X] and E[Y] are finite (or both sides are well-defined), even under dependence. For finite variances, Var(X + Y) = Var(X) + Var(Y) + 2 · Cov(X, Y), where Cov(X, Y) = E[(X − E[X])(Y − E[Y])] = E[XY] − E[X]E[Y]; independence implies Cov(X, Y) = 0, and Var(X + Y) = Var(X) + Var(Y) whenever Cov(X, Y) = 0. Tail probabilities P(X ≥ a) and P(X ≤ a) are defined for any random variable even without a finite mean; Markov (X ≥ 0 almost surely, meaning P(X ≥ 0) = 1, and a > 0): P(X ≥ a) ≤ [[E[X]|a]]; Chebyshev (finite mean μ, 0 < σ < ∞, k > 0): P(|X − μ| ≥ kσ) ≤ [[1|k²]].

## Key Steps

1. To evaluate P(A | B), first write out both events explicitly and identify their overlap A ∩ B (for example, on a fair 6-sided die with A = {6} and B = {2, 4, 6}, the overlap is A ∩ B = {6} of probability 1/6 inside P(B) = 3/6, giving P(A | B) = (1/6)/(3/6) = 1/3).
2. Apply Bayes' Theorem by expanding the denominator with the Law of Total Probability: P(B) = P(B ∩ A) + P(B ∩ ~A), which equals P(B | A)P(A) + P(B | ~A)P(~A) whenever P(A) > 0 and P(~A) > 0.
3. To find an expectation from a probability table, multiply each possible value by its probability and sum across all outcomes; for a 0/1 indicator I_{A}, the zero outcome drops out and leaves E[I_{A}] = P(A).
4. Decompose a complicated count X into a sum of 0/1 indicator variables X = I₁ + ... + Iₙ and apply linearity E[X] = ∑ P(Aᵢ), even when the indicators depend on each other.
5. Match the trial model before applying standard formulas: for n independent trials with fixed success probability p per trial, the success count follows Binomial(n, p) with mean np and variance np(1 − p); for independent trials with fixed success probability p > 0 repeated until the first success, the trial count follows Geometric(p) with mean [[1|p]] and variance [[1 − p|p²]].

## Watch Out

Confusing disjoint (mutually exclusive) events with independent events, or equating P(A | B) with P(B | A).

## Diagrams

![Binomial(n=6, p=0.5) with mean 3](./assets/diagrams/discrete-probability-and-tail-bounds-picture-1.svg)

## Connections

- **Interactive lesson:** [Discrete probability and tail bounds on Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds.md)
- **Previous in unit:** [Recurrences and asymptotic growth](./recurrences-and-asymptotic-growth.md)
- **Builds on:** [Counting, permutations, combinations](../../discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations.md) — Using binomial coefficients C(n, k) to build the Binomial(n, p) probability distribution
