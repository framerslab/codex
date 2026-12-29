---
id: d7657b06-b382-53e7-bc1c-07d870179a90
slug: the-conjugate-and-dividing-complex-numbers
title: The conjugate and dividing complex numbers
summary: 'To divide, multiply top and bottom by the bottom''s conjugate: the same real part, with the
  sign of the imaginary part flipped.'
extractiveSummary: 'To divide, multiply top and bottom by the bottom''s conjugate: the same real part,
  with the sign of the imaginary part flipped.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - complex-numbers
tags:
- college-algebra
- complex-numbers
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/complex-numbers/multiplying-complex-numbers
  - college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/complex-numbers/powers-of-i-repeat-every-four
  - college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
  - college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros
  - linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The conjugate and dividing complex numbers

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers/) (College Algebra → Complex numbers). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md).

## The Idea

To divide, multiply top and bottom by the bottom's conjugate: the same real part, with the sign of the imaginary part flipped.

## The Rule

- Conjugate of a + bi is a − bi.
- (a + bi)(a − bi) = a² + b²
- [[a + bi|c + di]] = [[(a + bi)(c − di)|c² + d²]], where the bottom c + di is not 0

## How It Works

1. Write the division as a fraction. Finish the bottom as one number c + di first; it must not be 0.
2. Then flip the sign of the bottom's i term: that is the conjugate.
3. Multiply top and bottom by it.
4. The bottom becomes c² + d², a plain number.
5. Multiply out the top, then divide each part by the bottom.

## Worked Example

**Question:** Divide: [[10 + 11i|3 + 2i]].

1. Conjugate of the bottom: 3 − 2i
2. [[(10 + 11i)(3 − 2i)|(3 + 2i)(3 − 2i)]]
3. Bottom: 3² + 2² = 13
4. Top: (10 + 11i)(3 − 2i) = 30 − 20i + 33i − 22i²
5. = 30 + 13i + 22 = 52 + 13i
6. [[52 + 13i|13]] = 4 + i
7. Check: (4 + i)(3 + 2i) = 10 + 11i

**Answer:** 4 + i

## Watch Out

(3 + 2i)(3 − 2i) is 9 + 4 = 13, not 9 − 4 = 5. The last piece is −4i², and i² = −1 turns it into +4. Write the i² piece out every time: the bottom is a sum of two squares, so it is never negative and never contains i.

## Quick Check

**Check:** [[10|3 + i]] = ?

- 3 + i
- 30 − 10i
- [[15|4]] − [[5|4]]i
- 3 − i

**Answer:** 3 − i

**Why:** Times 3 − i on top and bottom: [[30 − 10i|10]] = 3 − i.

## Spoken Summary

The conjugate of a number keeps its real part and flips the sign of its imaginary part. A number times its conjugate is a plain number: the real part squared plus the imaginary part squared, a sum of two squares. To divide, first make sure the bottom is not zero. Then multiply the top and the bottom by the conjugate of the bottom. For ten plus eleven i, over three plus two i, use three minus two i. The bottom becomes nine plus four, which is thirteen. The top becomes fifty-two plus thirteen i. Divide each part by thirteen, and the answer is four plus i. The usual mistake is subtracting on the bottom. Add the two squares.

## Diagrams

![The graph of y = 0 for x from −1 to 5.](./assets/diagrams/the-conjugate-and-dividing-complex-numbers-picture-1.svg)

## Connections

- **Interactive lesson:** [The conjugate and dividing complex numbers on Quarry School](https://quarry.school/courses/college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md)
- **Previous in unit:** [Multiplying complex numbers](./multiplying-complex-numbers.md)
- **Next in unit:** [Powers of i repeat every four](./powers-of-i-repeat-every-four.md)
- **Builds on:** [Multiplying complex numbers](../../college-algebra/complex-numbers/multiplying-complex-numbers.md) — Multiplying a complex number by its conjugate term by term
- **Builds on:** [The number i and the square root of a negative number](../../college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number.md) — Replacing i² with −1 so the denominator becomes real
- **Comes back in:** [The Fundamental Theorem of Algebra and complex conjugate pairs](../../college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md) — Pairing each nonreal zero with its conjugate
- **Comes back in:** [Building a polynomial from its zeros](../../college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md) — Multiplying conjugate factors to get real coefficients
- **Comes back in:** [Complex spaces and inner products](../../linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products.md) — Taking complex conjugates to form conjugate transpose A* and positive complex norms
