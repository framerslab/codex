---
id: c41e38a2-b93c-59d6-a774-abbcddb070a6
slug: end-behavior-of-a-polynomial-comes-from-its-leading-term
title: End behavior of a polynomial comes from its leading term
summary: For a polynomial of degree 1 or more, the left end matches the left end of its leading term a_{n}x^{n},
  and the right end matches its right end.
extractiveSummary: For a polynomial of degree 1 or more, the left end matches the left end of its leading
  term a_{n}x^{n}, and the right end matches its right end.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - power-functions-and-polynomial-functions
tags:
- college-algebra
- mathematics
- power-functions-and-polynomial-functions
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# End behavior of a polynomial comes from its leading term

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md).

## The Idea

For a polynomial of degree 1 or more, the left end matches the left end of its leading term a_{n}x^{n}, and the right end matches its right end.

## The Rule

- If f(x) = a_{n}x^{n} + (terms with lower powers), with leading coefficient a_{n} ≠ 0 and degree n ≥ 1, f has the same end behavior as y = a_{n}x^{n}.
- Right arm: when the leading coefficient a_{n} > 0, it goes up as x → ∞; when a_{n} < 0, it goes down.
- Left arm: an even degree matches the right arm; an odd degree points the opposite way.

## How It Works

1. Expand if needed and combine like terms. If the result is a constant c, including 0, stop: both ends stay at height c.
2. Find the highest power with a nonzero coefficient: that term is the leading term, wherever it is written. A bare minus sign in front means its coefficient is −1.
3. Use the leading coefficient's sign for the right arm (positive: up; negative: down), and the even or odd degree for the left arm.
4. Write the ends in arrow notation: the arrow on x says which way you look, and the arrow on f(x) says what the height does.
5. For actual outputs, use the whole polynomial. Where the leading term outweighs all the other terms together, a sample's sign is sure to match it, and signs can match sooner. A few samples can support the prediction but cannot prove it; if one disagrees, try an input farther from 0 on that side.

## Worked Example

**Question:** Find the end behavior of f(x) = 50x² − x³ + 100.

1. The highest power is 3, so the leading term is −x³, with coefficient −1.
2. Negative coefficient: as x → ∞, f(x) → −∞.
3. Odd degree: as x → −∞, f(x) → ∞.
4. Check: f(100) = −499,900 and f(−100) = 1,500,100.
5. f(10) = 4,100 is positive: small inputs can mislead.

**Answer:** As x → −∞, f(x) → ∞ (left arm up), and as x → ∞, f(x) → −∞ (right arm down).

## Watch Out

Taking the first term on the page as the leading term. In f(x) = 6 + 2x − x^{4}, the first term is 6, but the leading term is −x^{4}. Scan every term for its power, circle the highest, then read its sign; a bare minus sign means −1.

## Quick Check

**Check:** Which term decides the end behavior of f(x) = 3 + 4x − 2x²?

- −2x²
- 3
- 4x
- None of them

**Answer:** −2x²

**Why:** −2x² has the highest power, so it is the leading term.

## Spoken Summary

For degree one or more, far from zero, the term with the highest power wins. Its size grows so fast that the other terms cannot keep up. So a polynomial's ends behave like its leading term alone. The leading term is the one with the highest power, wherever it is written. For fifty x squared minus x cubed plus one hundred, the leading term is negative x cubed. Its right arm goes down, and since three is odd, its left arm goes up. Near zero, and even at some larger inputs, the other terms can still win, so use the leading term to predict the ends.

## Diagrams

![The graph of y = (x − 2)³ + 3 for x from −30 to 30, solid, beside y = x³, dashed.](./assets/diagrams/end-behavior-of-a-polynomial-comes-from-its-leading-term-picture-1.svg)

## Connections

- **Interactive lesson:** [End behavior of a polynomial comes from its leading term on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md)
- **Previous in unit:** [Polynomial vocabulary](./polynomial-vocabulary.md)
- **Next in unit:** [Intercepts of a polynomial](./intercepts-of-a-polynomial.md)
- **Builds on:** [End behavior of a power function](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function.md) — Applying the end-behavior rules of the power function y = a_{n}x^{n}
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Finding the degree and the leading term
- **Comes back in:** [Sketching a polynomial from its features](../../college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features.md) — Drawing the ends from the leading term
- **Comes back in:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Letting the leading terms decide behavior far from zero
