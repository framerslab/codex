---
id: d9c1bbf8-3bd8-5fbe-bcbd-2153f58cfb43
slug: newton-s-law-of-cooling
title: Newton's Law of Cooling
summary: A hot drink left on a table cools fast at first and then more and more slowly, settling toward
  the temperature of the room.
extractiveSummary: A hot drink left on a table cools fast at first and then more and more slowly, settling
  toward the temperature of the room.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-models
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-models
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-models/logistic-growth
  - calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Newton's Law of Cooling

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic models on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A hot drink left on a table cools fast at first and then more and more slowly, settling toward the temperature of the room. **Newton's Law of Cooling** models this: the gap between the object's temperature and the room's shrinks exponentially. T(t) = T_{s} + (T₀ − T_{s})e^{−kt}, where T_{s} is the temperature of the surroundings, T₀ the starting temperature and k > 0 a constant for that object and setting. The same formula covers warming: a cold drink in a warm room closes the gap from below.

## Core Rule

T(t) = T_{s} + (T₀ − T_{s})e^{−kt} with k > 0. As t grows, T(t) approaches T_{s}.

## Key Steps

1. Write T_{s}, T₀ and the formula.
2. Use a reading taken at a known time t > 0, with a temperature strictly between T₀ and T_{s}, to find k: isolate e^{−kt}, then take ln of both sides.
3. Use the formula with that k to find a temperature at a time, or to find the time a temperature is reached (isolate e^{−kt} again and take ln); when T₀ ≠ T_{s}, a temperature is reached at some t > 0 only if it lies strictly between T₀ and T_{s}.
4. Check a predicted temperature by recomputing T(t) at that time, and a found time by putting it back into T(t); a temperature outside the span from T₀ to T_{s} signals an error.

## Watch Out

Using the starting temperature in place of the gap. The coefficient of e^{−kt} is T₀ − T_{s}, not T₀: soup at 90 °C in a 20 °C room has T(t) = 20 + 70e^{−kt}, not 20 + 90e^{−kt}, which would start at 110 °C.

## Connections

- **Interactive lesson:** [Newton's Law of Cooling on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling.md)
- **Previous in unit:** [Half-life and doubling time](./half-life-and-doubling-time.md)
- **Next in unit:** [Logistic growth](./logistic-growth.md)
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Modeling a quantity whose rate of change is proportional to itself with base e
- **Builds on:** [Take a logarithm of both sides](../../college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md) — Isolating the power and taking ln to find k or a time
- **Comes back in:** [Slope fields and separable ODEs](../../calculus-1/differential-equations-intro/slope-fields-and-separable-differential-equations.md) — Deriving Newton's Law of Cooling from the separable differential equation dT/dt = −k(T − T_env).
