---
id: a70238a2-85c1-563e-918c-fa6fb406975d
slug: infinite-limits-and-limits-at-infinity
title: Infinite limits and asymptotes
summary: Infinity appears in calculus in two distinct ways.
extractiveSummary: Infinity appears in calculus in two distinct ways.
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
  - calculus-1/limits-and-continuity/continuity-and-the-intermediate-value-theorem
  - calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Infinite limits and asymptotes

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Limits and continuity on [Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Infinity appears in calculus in two distinct ways. Near a finite number a, a function has a **vertical asymptote** x = a whenever at least one one-sided limit equals +∞ or −∞; a **two-sided infinite limit** exists only when both sides tend to the same signed infinity (+∞ or −∞). When inputs x march far out toward ∞ or −∞ and the curve levels off near a finite height L, we have a limit at infinity and a **horizontal asymptote** y = L. Picture zooming in on a sheer vertical cliff versus looking miles down a flat highway toward the horizon.

## Core Rule

Vertical asymptote x = a: at least one of lim_{x → a^{−}} f(x) or lim_{x → a^{+}} f(x) is ∞ or −∞. Horizontal asymptote y = L: lim_{x → ∞} f(x) = L or lim_{x → −∞} f(x) = L. For any real p > 0, lim_{x → ∞} [[c|x^{p}]] = 0 and lim_{x → ±∞} [[c|&#124;x&#124;^{p}]] = 0 (and lim_{x → −∞} [[c|x^{p}]] = 0 whenever x^{p} is real for negative x, such as positive integer p). When x < 0, √{x²} = |x| = −x.

## Key Steps

1. For vertical asymptotes of a rational function, cancel any common factors first; every remaining denominator zero gives a vertical asymptote.
2. For one-sided infinite limits of a rational function at a denominator zero x = a, first cancel any common factors so the reduced numerator is nonzero at a, then compare the signs of the reduced numerator and denominator on the chosen side of a.
3. For limits as x → ±∞ of rational functions, divide numerator and denominator by the highest power of x in the denominator; for radical ratios, divide by the effective dominant growth power of the denominator (for example, √{x⁴ + 1} grows like x², not x⁴), using √{x²} = |x|.
4. Once every remaining piece in the numerator and denominator approaches a finite limit (with a nonzero denominator limit), apply the finite arithmetic limit laws and replace each [[c|x^{p}]] term (where p > 0 and x^{p} is real in the limit direction) with 0, using √{x²} = −x whenever x → −∞; never replace one sub-expression by 0 while another factor diverges (for example, x(√{1 + [[1|x]]} − 1) → [[1|2]] as x → ∞, whereas replacing [[1|x]] by 0 first gives 0).

## Watch Out

Assuming every function has at most one horizontal asymptote, or writing √{x²} = x as x → −∞. For example, [[√{4x² + 1}|x + 3]] approaches +2 as x → ∞ and −2 as x → −∞, giving two distinct horizontal asymptotes.

## Diagrams

![The graph of y = 1/(x − 2) + 1 for x from −4 to 8, with the asymptotes marked.](./assets/diagrams/infinite-limits-and-limits-at-infinity-picture-1.svg)

## Connections

- **Interactive lesson:** [Infinite limits and asymptotes on Quarry School](https://quarry.school/courses/calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity.md)
- **Previous in unit:** [Continuity and the IVT](./continuity-and-the-intermediate-value-theorem.md)
- **Builds on:** [Limits from graphs and tables](../../calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md) — Checking left-hand and right-hand behavior near vertical breaks.
- **Builds on:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Using end behavior and dominant terms to locate horizontal asymptotes.
- **Comes back in:** [Antiderivatives and Riemann sums](../../calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums.md) — Taking the limit as the number of strips n → ∞ to define exact definite integrals.
