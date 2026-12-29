---
id: 48bb14a6-8be4-57ba-afd8-85251bdfa349
slug: writing-a-formula-from-a-graph
title: Writing a formula from a graph
summary: When a graph shows every zero, all real, each zero c gives a factor (x − c), starting at its
  lowest fitting power; once the powers fit every given fact, one exact point off the x-axis gives the
  multiplier.
extractiveSummary: When a graph shows every zero, all real, each zero c gives a factor (x − c), starting
  at its lowest fitting power; once the powers fit every given fact, one exact point off the x-axis gives
  the multiplier.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - graphs-of-polynomial-functions
tags:
- college-algebra
- graphs-of-polynomial-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/graphs-of-polynomial-functions/sketching-a-polynomial-from-its-features
  - college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/graphs-of-polynomial-functions/largest-and-smallest-values-on-an-interval
  - college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros
  - college-algebra/rational-functions/writing-a-rational-function-from-its-graph
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Writing a formula from a graph

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md).

## The Idea

When a graph shows every zero, all real, each zero c gives a factor (x − c), starting at its lowest fitting power; once the powers fit every given fact, one exact point off the x-axis gives the multiplier.

## The Rule

- When all the zeros are real, so the graph shows every one: f(x) = a(x − c_{1})^{m_{1}}(x − c_{2})^{m_{2}}···, with a ≠ 0.
- Lowest powers that fit: 1 for a straight crossing, 2 for a touch and turn, 3 for a flattened crossing. A touch shows only that the power is even: a stated fact may need 4 or more.

## How It Works

1. List the zeros where the graph meets the x-axis.
2. Give each zero a starting power, as in the rule. A stated multiplicity sets that zero's power; a stated degree must equal the sum of the powers when all zeros are real.
3. Write f(x) = a times the factors, each raised to its zero's power: a zero at c gives (x − c), so −2 gives (x + 2), and a touch at 1 gives (x − 1)² at the lowest power, or the power step 2 set.
4. Put in an exact point off the x-axis, work out the factors, and solve for a. A height estimated between grid lines can give the wrong a.
5. Check every given fact: other points, both ends and any stated degree. If one fails, recheck the coordinates and arithmetic. If the ends disagree, recheck the zeros, their shapes and the arms: raising a power by two cannot fix the ends. Otherwise try the powers the graph leaves open from the lowest total degree up, keeping each zero's shape and any stated degree, and solve for a again; the first that fits every fact is a lowest-degree formula.

## Worked Example

**Question:** A graph crosses the x-axis straight through at x = −2, touches it and turns back at x = 1, and passes through (0, 4) and (2, 8). Its left arm goes down and its right arm goes up. Write a formula of the lowest possible degree.

1. Zeros: −2 (straight crossing, power 1) and 1 (touch and turn, power 2).
2. f(x) = a(x + 2)(x − 1)²
3. Use (0, 4): 4 = a(0 + 2)(0 − 1)² = 2a, so a = 2.
4. Check (2, 8): 2(4)(1)² = 8. The leading term 2x³ sends the left end down and the right end up.

**Answer:** f(x) = 2(x + 2)(x − 1)²

## Watch Out

Assuming the number in front is 1. Use a point off the x-axis to solve for it.

## Quick Check

**Check:** A graph crosses straight through at x = 3 and touches and turns at x = −1. Which lowest-degree factors fit?

- (x − 3)(x + 1)²
- (x + 3)(x − 1)²
- (x − 3)²(x + 1)
- (x − 3)(x + 1)

**Answer:** (x − 3)(x + 1)²

**Why:** (x − 3) for the straight crossing at 3, and (x + 1)² for the touch at −1.

## Spoken Summary

When the graph shows every zero and all are real, each zero gives a factor: a zero at c gives x minus c. A straight crossing gets power one. A touch and turn needs an even power, and two is the lowest. The lowest powers are only a start: the finished formula must fit every given fact. Then one exact point off the x-axis finds the number in front. For a graph that crosses at negative two, touches at one, and passes through zero, four, write a, times x plus two, times the square of x minus one. Zero gives four equals two a, so a is two.

## Diagrams

![The graph of y = 2(x − 1)² − 8 for x from −3 to 5, solid, beside y = (x − 1)² − 4, dashed.](./assets/diagrams/writing-a-formula-from-a-graph-picture-1.svg)

## Connections

- **Interactive lesson:** [Writing a formula from a graph on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md)
- **Previous in unit:** [Sketching a polynomial from its features](./sketching-a-polynomial-from-its-features.md)
- **Next in unit:** [Largest and smallest values on an interval](./largest-and-smallest-values-on-an-interval.md)
- **Builds on:** [Zeros from the factored form](../../college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md) — Turning each zero back into a factor
- **Builds on:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Choosing even powers for touches and odd powers for crossings
- **Comes back in:** [Building a polynomial from its zeros](../../college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md) — Using a point off the x-axis to find the multiplier
- **Comes back in:** [Writing a rational function from its graph](../../college-algebra/rational-functions/writing-a-rational-function-from-its-graph.md) — Finding the multiplier a from one more point
