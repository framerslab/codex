---
id: 374e9237-20a7-5a53-a09c-6d16a84ea00c
slug: computing-limits-algebraically-and-squeeze-theorem
title: Limit laws and the Squeeze Theorem
summary: Picture walking down a corridor whose floor and ceiling pinch together toward the same height
  L, or reading a blueprint to find a room's exact ceiling height without guessing from sample points.
extractiveSummary: Picture walking down a corridor whose floor and ceiling pinch together toward the same
  height L, or reading a blueprint to find a room's exact ceiling height without guessing from sample
  points.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - limits-and-continuity
tags:
- calculus-1
- distilled-summary
- limits-and-continuity
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables
  - college-algebra/rational-functions/vertical-asymptotes-and-holes
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem
  - calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative
  - calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Limit laws and the Squeeze Theorem

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Limits and continuity on [Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture walking down a corridor whose floor and ceiling pinch together toward the same height L, or reading a blueprint to find a room's exact ceiling height without guessing from sample points. **Limit laws** let you compute limits algebraically from simpler pieces.

## Core Rule

If lim_{x → a} f(x) = L and lim_{x → a} g(x) = M both exist as finite real numbers, then limits distribute over sums (L + M), differences (L − M), products (LM), and quotients ([[L|M]] when M ≠ 0). Squeeze Theorem: if g(x) ≤ f(x) ≤ h(x) near a and lim_{x → a} g(x) = lim_{x → a} h(x) = L, then lim_{x → a} f(x) = L. Special trig limits (radians): lim_{θ → 0} [[sin θ|θ]] = 1 and lim_{θ → 0} [[1 − cos θ|θ]] = 0 (since for θ near 0 with 1 + cos θ ≠ 0, [[1 − cos θ|θ]] = [[1 − cos²θ|θ(1 + cos θ)]] = ([[sin θ|θ]]) · [[sin θ|1 + cos θ]] → 1 · [[0|2]] = 0).

## Key Steps

1. Try direct substitution first: when direct substitution applies for the two-sided limit at x = a, evaluate f(a) and stop.
2. If [[0|0]] appears, analyze the limit by algebraic rewriting (factoring, radical conjugates, common denominators), bounds such as the Squeeze Theorem, or known trigonometric limits such as lim_{θ → 0} [[sin θ|θ]] = 1.
3. When an algebraic rewrite exposes a shared factor (x − a), cancel it for x ≠ a; if the reduced expression is continuous at x = a, substitute x = a, and otherwise analyze the reduced expression (for example, [[x|x²]] reduces to [[1|x]] for x ≠ 0 and has no finite two-sided limit at 0).
4. For a product u(x) sin([[1|x]]) or u(x) cos([[1|x]]), use |sin([[1|x]])| ≤ 1 (or |cos([[1|x]])| ≤ 1) to write |u(x) sin([[1|x]])| ≤ |u(x)|, which gives the two-sided bound −|u(x)| ≤ u(x) sin([[1|x]]) ≤ |u(x)| for the original product (even if u(x) changes sign). These outer bounds share a limit when |u(x)| → 0, in which case both approach 0 and the Squeeze Theorem forces the product to 0; if two outer bounds approach different limits, that pair of bounds does not settle the limit and tighter bounds or another method are needed.

## Watch Out

Applying the quotient limit law when the denominator's limit is 0. You cannot split lim_{x → 2} [[x² − 4|x − 2]] into [[0|0]]; the quotient law holds only when the denominator approaches a nonzero number.

## Diagrams

![The graph of y = x² for x from −2.5 to 2.5, solid, beside y = −x², dashed.](./assets/diagrams/computing-limits-algebraically-and-squeeze-theorem-picture-1.svg)

## Connections

- **Interactive lesson:** [Limit laws and the Squeeze Theorem on Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md)
- **Previous in unit:** [Limits from graphs and tables](./understanding-limits-from-graphs-and-tables.md)
- **Next in unit:** [Continuity and the IVT](./continuity-and-the-intermediate-value-theorem.md)
- **Builds on:** [Limits from graphs and tables](../../calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md) — Building exact algebraic proofs on top of graphical and numerical limit intuition.
- **Builds on:** [Vertical asymptotes and holes](../../college-algebra/rational-functions/vertical-asymptotes-and-holes.md) — Canceling shared zero factors that produce removable holes.
- **Comes back in:** [Continuity and the IVT](../../calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem.md) — Evaluating limits algebraically to verify the three-part continuity checklist.
- **Comes back in:** [Limit definition of the derivative](../../calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative.md) — Canceling the zero factor h in the 0/0 difference quotient limit.
- **Comes back in:** [Linearization, Newton, and L'Hopital](../../calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital.md) — Resolving 0/0 and ∞/∞ indeterminate limit forms with L'Hopital's Rule.
