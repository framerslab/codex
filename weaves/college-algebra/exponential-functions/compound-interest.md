---
id: 7cd8641d-c5cf-5b10-8bac-fe39af773a31
slug: compound-interest
title: Compound interest
summary: Compound interest pays [[r|n]] of the balance n times a year, so on a payment date after t years
  a deposit P has grown to A = P(1 + [[r|n]])^{nt}.
extractiveSummary: Compound interest pays [[r|n]] of the balance n times a year, so on a payment date
  after t years a deposit P has grown to A = P(1 + [[r|n]])^{nt}.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-functions
tags:
- college-algebra
- exponential-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/exponential-functions/find-the-equation-from-two-points
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Compound interest

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/compound-interest/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/compound-interest.md).

## The Idea

Compound interest pays [[r|n]] of the balance n times a year, so on a payment date after t years a deposit P has grown to A = P(1 + [[r|n]])^{nt}.

## The Rule

- A = P(1 + [[r|n]])^{nt}: P is the deposit, r the stated yearly rate as a decimal, n the payments a year, and t the years.
- It holds on payment dates, when nt is a whole number; between dates, count only the payments already made.
- Each payment multiplies the balance by 1 + [[r|n]], so interest earns interest.

## How It Works

1. Name P, the stated yearly rate r as a decimal, n and t from the story.
2. Work out [[r|n]], the share each payment adds, and the number of payments made: nt on a payment date, or only the payments already made between dates.
3. Raise 1 + [[r|n]] to that number of payments, keeping the calculator's full value.
4. Multiply by P, and round the final balance to the nearest cent.

## Worked Example

**Question:** $1,000 is put in an account paying 6% a year, paid monthly. How much is in it after 5 years, to the nearest cent?

1. P = 1,000, r = 0.06, n = 12 and t = 5.
2. [[r|n]] = 0.005 and nt = 60.
3. 1.005^{60} ≈ 1.34885015, so A ≈ 1,348.85.

**Answer:** $1,348.85

## Watch Out

Using r instead of [[r|n]], or t instead of nt. 1,000 · 1.06^{60} pays 6% every month and gives about $32,988, not $1,348.85.

## Quick Check

**Check:** Interest of 8% a year is paid every 3 months. What does each payment add?

- 2%
- 8%
- 24%
- 0.08%

**Answer:** 2%

**Why:** [[r|n]] = [[0.08|4]] = 0.02, which is 2%.

## Spoken Summary

A bank paying six percent a year may pay a share of it every month: half a percent, twelve times a year. Each month's interest is paid on a balance that already holds the earlier interest, so interest earns interest, like a rolling snowball. The formula: divide r by n, add one, raise that to the number of payments, n times t on a payment date, then multiply by P. For one thousand dollars at six percent paid monthly for five years, that is one thousand times one point zero zero five to the sixtieth: about one thousand three hundred forty-eight dollars and eighty-five cents.

## Diagrams

![The graph of y = 1000·1.0617^x for x from 0 to 10.](./assets/diagrams/compound-interest-picture-1.svg)

## Connections

- **Interactive lesson:** [Compound interest on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/compound-interest/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/compound-interest.md)
- **Previous in unit:** [Find the equation from two points](./find-the-equation-from-two-points.md)
- **Next in unit:** [The number e and continuous growth](./the-number-e-and-continuous-growth.md)
- **Builds on:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Multiplying the balance by 1 plus the rate at each payment
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Recognizing growth by a fixed factor as an exponential function
- **Comes back in:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Compounding more often with a smaller share per payment
