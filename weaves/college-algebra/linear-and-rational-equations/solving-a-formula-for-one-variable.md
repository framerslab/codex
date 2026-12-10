---
id: bc8d6f9b-19a6-55cd-81b6-faf461613cf3
slug: solving-a-formula-for-one-variable
title: Solving a formula for one variable
summary: 'A formula ties several quantities together: d = rt says distance is rate times time.'
extractiveSummary: 'A formula ties several quantities together: d = rt says distance is rate times time.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - linear-and-rational-equations
tags:
- college-algebra
- distilled-summary
- linear-and-rational-equations
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/linear-and-rational-equations/rational-equations
  - college-algebra/linear-and-rational-equations/solving-a-linear-equation
  - college-algebra/linear-and-rational-equations/linear-equations-with-fractions
  - college-algebra/inverses-and-radical-functions/inverses-of-rational-functions
  requires: *id001
  references: []
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Solving a formula for one variable

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Linear and rational equations on [Quarry School](https://quarry.school/courses/college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A formula ties several quantities together: d = rt says distance is rate times time. To **solve a formula for a variable** means to rewrite it with that variable alone on one side. Treat every other letter as if it were a known number and use the same steps as before. Dividing both sides of d = rt by r gives t = [[d|r]], which holds when r ≠ 0. It is like running a unit converter backwards: F = 1.8C + 32 turns a Celsius temperature into Fahrenheit, and the same formula solved for C turns Fahrenheit into Celsius.

## Core Rule

Every formula in this unit can be rewritten as M · v = N, where v is the chosen variable and the expressions M and N do not hold v. Reach that form with the equation-solving steps, every other letter treated as a known number. When M ≠ 0, v = [[N|M]], and the condition M ≠ 0 is stated with the answer. When M = 0 the formula does not fix v: every value of v that the setting allows works if N is 0 as well, and none works otherwise.

## Key Steps

1. Name the variable to solve for; treat every other letter as a known number.
2. Clear fractions and remove parentheses if that brings the chosen variable into the open.
3. Collect every term that holds the chosen variable on one side; if there are two or more, factor the variable out.
4. Divide both sides by whatever multiplies the chosen variable, and state that it must be nonzero. If it is 0, the chosen variable is not fixed: every allowed value works when the other side is 0 as well, and none works otherwise.
5. Check by putting the new expression for the chosen variable back into the original formula and simplifying: the two sides should become the same for every allowed value. A set of numbers makes a quick spot check as well.

## Watch Out

Leaving the chosen variable on both sides. From A = P + Prt, writing P = A − Prt has not solved for P, because P still appears on the right. Factor P out of every term that holds it, then divide.

## Connections

- **Interactive lesson:** [Solving a formula for one variable on Quarry School](https://quarry.school/courses/college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable.md)
- **Previous in unit:** [Rational equations](./rational-equations.md)
- **Builds on:** [Solving a linear equation](../../college-algebra/linear-and-rational-equations/solving-a-linear-equation.md) — Using the same equation-solving steps with other letters held fixed
- **Builds on:** [Linear equations with fractions](../../college-algebra/linear-and-rational-equations/linear-equations-with-fractions.md) — Clearing fractions first
- **Builds on:** [Inverses of rational functions](../../college-algebra/inverses-and-radical-functions/inverses-of-rational-functions.md) — Gathering every term with the variable on one side and factoring it out
- **Comes back in:** [The power-reducing formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas.md) — Isolating one quantity in a formula
