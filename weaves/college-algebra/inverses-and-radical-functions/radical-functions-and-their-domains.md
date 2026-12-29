---
id: 3f297c9c-872a-5a19-a1ef-235932234308
slug: radical-functions-and-their-domains
title: Radical functions and their domains
summary: A radical function is a rule with x under a root sign, such as √{2x + 6} or ∛x.
extractiveSummary: A radical function is a rule with x under a root sign, such as √{2x + 6} or ∛x.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - inverses-and-radical-functions
tags:
- college-algebra
- distilled-summary
- inverses-and-radical-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Radical functions and their domains

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A radical function is a rule with x under a root sign, such as √{2x + 6} or ∛x. Picture the root sign as a gate with a guard. The square root guard turns away every negative number, because no real number times itself gives a negative. So the expression under the root, called the inside, must come out 0 or more. The domain is the set of x values that get past the guard. A square root function always has this guard. A cube root function has an open gate: it takes negatives, zero and positives alike, so its domain is every real number.

## Core Rule

Square root (and every even root): f(x) = √{ax + b} gives a real number only when ax + b ≥ 0. Solve that inequality. Its solution is the domain.

Cube root (and every odd root): g(x) = ∛(ax + b) gives a real number for every x. Its domain is (−∞, ∞).

## Key Steps

1. Find the root sign and name it: square root (even) or cube root (odd). These steps are for an inside of the form ax + b with a ≠ 0.
2. If it is a cube root, stop: a cube root accepts every real number, so the domain is every real number, (−∞, ∞).
3. If it is a square root, copy everything under the root sign and write: inside ≥ 0.
4. Solve the inequality for x the way you solve an equation: undo the adding or subtracting first, then undo the multiplying. If you multiply or divide both sides by a negative number, flip the sign.
5. Write the domain as an inequality and as an interval. When the root is not the bottom of a fraction, the endpoint gets a square bracket, because an inside of 0 is allowed: √{0} = 0.

## Watch Out

Writing x ≥ 0 out of habit. The condition belongs to the whole inside, not to x alone. For f(x) = √{2x + 6}, the answer x ≥ 0 throws away every input from −3 up to, but not including, 0, and those inputs work: x = −1 gives √{4} = 2. To avoid it, copy everything under the root sign first, write ≥ 0 after it, and only then solve.

## Diagrams

![The graph of y = √(2(x + 3)) for x from −6 to 8, with the domain and the range marked.](./assets/diagrams/radical-functions-and-their-domains-picture-1.svg)

![The graph of y = √(2(x + 3)) for x from −6 to 8, with the domain and the range marked.](./assets/diagrams/radical-functions-and-their-domains-picture-2.svg)

## Connections

- **Interactive lesson:** [Radical functions and their domains on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains.md)
- **Previous in unit:** [Inverses of other polynomials](./inverses-of-other-polynomials.md)
- **Next in unit:** [Inverses of rational functions](./inverses-of-rational-functions.md)
