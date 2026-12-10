---
id: a17fc549-8758-5117-8318-141c74a41573
slug: the-power-rule
title: The power rule
summary: 'Raising a power to a power multiplies the exponents: (2³)⁴ = 2^{12}.'
extractiveSummary: 'Raising a power to a power multiplies the exponents: (2³)⁴ = 2^{12}.'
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
  - college-algebra/properties-of-logarithms/the-quotient-rule
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/properties-of-logarithms/expanding-and-condensing
  - college-algebra/properties-of-logarithms/change-of-base
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  - college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# The power rule

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Properties of logarithms on [Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-power-rule/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-power-rule.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Raising a power to a power multiplies the exponents: (2³)⁴ = 2^{12}. So the logarithm of a power is the exponent times the logarithm: log_{b} (M^{p}) = p · log_{b} M. The exponent comes down in front. It is like a recipe made 4 times over: if one batch takes 3 cups, 4 batches take 4 · 3 cups. M must be positive; p can be any real number, so roots work too: log_{b} √{M} = [[1|2]] log_{b} M.

## Core Rule

For b > 0, b ≠ 1, M > 0 and any real number p: log_{b} (M^{p}) = p · log_{b} M.

## Key Steps

1. Check that the base is positive and not 1, and that the number being raised to the power is positive.
2. Write a root as a fractional power: √{M} = M^{[[1|2]]}, ∛{M} = M^{[[1|3]]}; write [[1|M]] as M^{−1}.
3. Bring the exponent down in front of the logarithm.
4. To combine p · log_{b} M into one logarithm, move the number in front up as an exponent: log_{b} (M^{p}).

## Watch Out

Raising the logarithm to the power instead of its input. (log_{b} M)^{p} is not, in general, log_{b} (M^{p}): the power rule moves the exponent of the input, not an exponent on the whole logarithm.

## Connections

- **Interactive lesson:** [The power rule on Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-power-rule/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-power-rule.md)
- **Previous in unit:** [The quotient rule](./the-quotient-rule.md)
- **Next in unit:** [Expanding and condensing](./expanding-and-condensing.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Reading a logarithm as an exponent
- **Builds on:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Requiring a positive input for the logarithm
- **Comes back in:** [Expanding and condensing](../../college-algebra/properties-of-logarithms/expanding-and-condensing.md) — Moving a coefficient up as an exponent
- **Comes back in:** [Change of base](../../college-algebra/properties-of-logarithms/change-of-base.md) — Bringing the exponent down with the power rule
- **Comes back in:** [Take a logarithm of both sides](../../college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md) — Bringing the exponent down with the power rule
- **Comes back in:** [Exponential inequalities with logarithms](../../college-algebra/exponential-and-logarithmic-inequalities/exponential-inequalities-with-logarithms.md) — Bringing the exponent down as a factor
