---
id: c8af9f45-f993-52ec-9b3a-d1d4b3674e89
slug: end-behavior-of-a-power-function
title: End behavior of a power function
summary: 'For kx^{p} with p = 1, 2, 3, … and k ≠ 0, the arms rise or fall without stopping: the sign of
  k sets the right arm, and an even or odd p sets the left arm.'
extractiveSummary: 'For kx^{p} with p = 1, 2, 3, … and k ≠ 0, the arms rise or fall without stopping:
  the sign of k sets the right arm, and an even or odd p sets the left arm.'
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
  - college-algebra/power-functions-and-polynomial-functions/power-functions
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# End behavior of a power function

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function.md).

## The Idea

For kx^{p} with p = 1, 2, 3, … and k ≠ 0, the arms rise or fall without stopping: the sign of k sets the right arm, and an even or odd p sets the left arm.

## The Rule

- For f(x) = kx^{p} with p = 1, 2, 3, … and k ≠ 0:
- Right arm: k > 0 means as x → ∞, f(x) → ∞; k < 0 means as x → ∞, f(x) → −∞.
- Left arm: an even p points the same way as the right arm; an odd p points the opposite way.

## How It Works

1. Rewrite the formula as kx^{p} first, then read k, the signed number in front, and p, the exponent: (−2x)^{4} = 16x^{4}, so k = 16. The arm rules need a positive whole-number p and k ≠ 0; p = 0 gives level ends at height k.
2. Right arm: a positive k sends it up, f(x) → ∞ as x → ∞; a negative k sends it down, f(x) → −∞.
3. Left arm: same direction for an even p, opposite for an odd p.
4. Write each end in arrow notation: as x → −∞, … and as x → ∞, ….
5. Check with one positive and one negative input, such as 10 and −10, and compare the signs with the predicted arms.

## Worked Example

**Question:** Describe the end behavior of f(x) = −2x^{5}, in arrow notation.

1. k = −2 and p = 5.
2. k < 0, so as x → ∞, f(x) → −∞: the right arm goes down.
3. p = 5 is odd, so the left arm goes the other way: as x → −∞, f(x) → ∞.
4. Check: f(10) = −200,000 and f(−10) = 200,000.

**Answer:** As x → −∞, f(x) → ∞ (left arm up), and as x → ∞, f(x) → −∞ (right arm down).

## Watch Out

Reading −x^{4} as (−x)^{4}. The power touches only x, and the minus sign in front is k = −1, applied last. So −x^{4} has both arms down, while (−x)^{4} = x^{4} has both arms up. Write k out with its sign first.

## Quick Check

**Check:** What does f(x) = 3x^{4} do far to the left?

- f(x) → ∞
- f(x) → −∞
- f(x) → 0
- f(x) → 3

**Answer:** f(x) → ∞

**Why:** k = 3 > 0 sends the right arm up, and the even power sends the left arm the same way: up.

## Spoken Summary

End behavior is what a graph does far to the left and far to the right. For a power function with a positive whole-number power and k not zero, two things decide it. The sign of k sets the right arm: positive goes up forever, negative goes down. Then the power sets the left arm. An even power points it the same way as the right arm, and an odd power points it the opposite way. For negative two x to the fifth, the right arm goes down, and since five is odd, the left arm goes up.

## Diagrams

![The graph of y = x² for x from −4 to 4, solid, beside y = −x², dashed.](./assets/diagrams/end-behavior-of-a-power-function-picture-1.svg)

## Connections

- **Interactive lesson:** [End behavior of a power function on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function.md)
- **Previous in unit:** [Power functions](./power-functions.md)
- **Next in unit:** [Polynomial vocabulary](./polynomial-vocabulary.md)
- **Builds on:** [Power functions](../../college-algebra/power-functions-and-polynomial-functions/power-functions.md) — Reading a power function as kx^{p} with its coefficient k and power p
- **Comes back in:** [End behavior of a polynomial comes from its leading term](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md) — Applying the end-behavior rules of the power function y = a_{n}x^{n}
