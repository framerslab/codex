---
id: 22b563a4-b6c1-5ab6-80c2-2d75a41b943b
slug: the-number-e-and-continuous-growth
title: The number e and continuous growth
summary: For $1 at 100% interest for a year, paying more and more often makes (1 + [[1|n]])^{n} close
  in on e ≈ 2.718281828, and continuous compounding gives A = Pe^{rt}.
extractiveSummary: For $1 at 100% interest for a year, paying more and more often makes (1 + [[1|n]])^{n}
  close in on e ≈ 2.718281828, and continuous compounding gives A = Pe^{rt}.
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
  - college-algebra/exponential-functions/compound-interest
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  - college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations
  - college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling
  - college-algebra/exponential-and-logarithmic-models/logistic-growth
  - calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions
  - statistics/probability-and-random-variables/random-variables-binomial-and-poisson
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# The number e and continuous growth

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/the-number-e-and-continuous-growth/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/the-number-e-and-continuous-growth.md).

## The Idea

For $1 at 100% interest for a year, paying more and more often makes (1 + [[1|n]])^{n} close in on e ≈ 2.718281828, and continuous compounding gives A = Pe^{rt}.

## The Rule

- e ≈ 2.718281828 is the number (1 + [[1|n]])^{n} closes in on as n grows.
- Continuous compounding: A = Pe^{rt}, with P the deposit, r the yearly rate as a decimal, and t in years.
- A quantity whose rate of change is k times its current amount is f(t) = ae^{kt}, with k the continuous rate as a decimal; for a > 0, k > 0 is growth and k < 0 is decay.

## How It Works

1. Check that the problem says compounded continuously, or a continuous rate proportional to the current amount.
2. For continuously compounded interest, use A = Pe^{rt}: P the deposit, r the yearly rate as a decimal, t in years. When the rate of change is a fixed multiple of the current amount, use f(t) = ae^{kt}: a the starting amount, k the continuous rate as a decimal, not the percent changed over a whole time unit, negative for decay of a positive amount, and t in the rate's time unit.
3. Work out the exponent, rt or kt.
4. Find e to that power with the calculator's e^{x} key, not a rounded e, and multiply.
5. Round as the question asks. For a positive starting amount, a positive rate grows and a negative rate decays.

## Worked Example

**Question:** $2,500 is put in an account paying 5% a year compounded continuously. How much is in it after 8 years?

1. rt = 0.05 · 8 = 0.4.
2. e^{0.4} ≈ 1.49182470.
3. A ≈ 2,500 · 1.49182470 ≈ 3,729.56.

**Answer:** $3,729.56

## Watch Out

Typing e as 2.7 or 2.72. 2,500 · 2.72^{0.4} ≈ 3,730.50, 94 cents too much: use the e^{x} key. And for a positive starting amount, decay needs a negative rate: 200e^{0.1t} grows.

## Quick Check

**Check:** Which model shows continuous decay of 300 units?

- 300e^{−0.2t}
- 300e^{0.2t}
- 300 · 1.2^{t}
- −300e^{0.2t}

**Answer:** 300e^{−0.2t}

**Why:** A positive amount decays continuously when the rate k is negative.

## Spoken Summary

Take one dollar at one hundred percent interest for a year. Paid once, you end with two dollars. Paid twice, two dollars twenty-five. Paid every day, about two seventy-one. Paying more often adds less and less, and the total closes in on one number, about two point seven one eight, called e. When interest is paid all the time, the balance is P times e to the r t. For two thousand five hundred dollars at five percent compounded continuously for eight years, that is about three thousand seven hundred twenty-nine dollars and fifty-six cents.

## Diagrams

![The graph of y = e^x for x from −3 to 3.](./assets/diagrams/the-number-e-and-continuous-growth-picture-1.svg)

## Connections

- **Interactive lesson:** [The number e and continuous growth on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/the-number-e-and-continuous-growth/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/the-number-e-and-continuous-growth.md)
- **Previous in unit:** [Compound interest](./compound-interest.md)
- **Builds on:** [Compound interest](../../college-algebra/exponential-functions/compound-interest.md) — Compounding more often with a smaller share per payment
- **Comes back in:** [Common and natural logarithms](../../college-algebra/logarithmic-functions/common-and-natural-logarithms.md) — Using the number e as a base
- **Comes back in:** [Doubling time and growth equations](../../college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md) — Using the continuous growth model with base e
- **Comes back in:** [Newton's Law of Cooling](../../college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling.md) — Modeling a quantity whose rate of change is proportional to itself with base e
- **Comes back in:** [Logistic growth](../../college-algebra/exponential-and-logarithmic-models/logistic-growth.md) — Recognizing early logistic growth as exponential growth in base e
- **Comes back in:** [Trig, exponential, and log derivatives](../../calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md) — Using base e so the exponential function's height and slope match identically.
- **Comes back in:** [Random variables, binomial and Poisson](../../statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md) — Using the natural base e in the Poisson probability distribution.
