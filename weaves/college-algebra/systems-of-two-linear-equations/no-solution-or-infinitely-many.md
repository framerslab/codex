---
id: 92dd5e6e-8993-5437-9b42-c9e06dc9fac4
slug: no-solution-or-infinitely-many
title: No solution, or infinitely many
summary: Two lines in a plane can cross once, never meet, or be the same line.
extractiveSummary: Two lines in a plane can cross once, never meet, or be the same line.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - systems-of-two-linear-equations
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- systems-of-two-linear-equations
relationships:
  prerequisites: &id001
  - college-algebra/systems-of-two-linear-equations/the-elimination-method
  - college-algebra/linear-and-rational-equations/one-solution-none-or-every-number
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/systems-of-two-linear-equations/writing-a-system-from-a-story
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# No solution, or infinitely many

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Systems of two linear equations on [Quarry School](https://quarry.school/courses/college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two lines in a plane can cross once, never meet, or be the same line. Parallel lines never meet, so their system has **no solution**: it is **inconsistent**. Two equations for the same line share every point, so the system has **infinitely many solutions**: it is **dependent**. Algebra shows which: if both unknowns cancel and a false statement such as 0 = 2 is left, there is no solution; if 0 = 0 is left, there are infinitely many. It is like two train tracks: side by side they never meet, and laid one on the other they meet everywhere.

## Core Rule

A system of two linear equations has exactly one solution (the lines cross), no solution (parallel lines: elimination leaves a false statement such as 0 = 2), or infinitely many solutions (the same line: elimination leaves 0 = 0, and the solutions are the pairs (x, y) on that line).

## Key Steps

1. Solve by substitution or elimination as usual.
2. If both unknowns drop out and a false statement is left, write: no solution.
3. If both drop out and a true statement such as 0 = 0 is left, write the solutions as the points of the line: solve one equation for y and write (x, that expression), or for a vertical line x = a, write (a, y) for every real y.
4. To predict without solving, write each equation that has a y term as y = mx + c: different slopes give one solution; equal slopes and different intercepts give none; equal slopes and equal intercepts give infinitely many. Two vertical lines x = a and x = b are the same line when a = b (infinitely many solutions) and parallel when a ≠ b (no solution), and a vertical line meets any line with a slope once.

## Watch Out

Calling 0 = 0 'no solution' because x vanished. A true statement means every point of the line works; only a false statement such as 0 = 2 means no solution.

## Diagrams

![The graph of y = −0.5x + 2 for x from −2 to 6, solid, beside y = −0.5x + 1.5, dashed.](./assets/diagrams/no-solution-or-infinitely-many-picture-1.svg)

## Connections

- **Interactive lesson:** [No solution, or infinitely many on Quarry School](https://quarry.school/courses/college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many.md)
- **Previous in unit:** [The elimination method](./the-elimination-method.md)
- **Next in unit:** [Writing a system from a story](./writing-a-system-from-a-story.md)
- **Builds on:** [The elimination method](../../college-algebra/systems-of-two-linear-equations/the-elimination-method.md) — Adding multiples of the equations to eliminate the unknowns
- **Builds on:** [One solution, none, or every number](../../college-algebra/linear-and-rational-equations/one-solution-none-or-every-number.md) — Reading a true leftover statement as every point and a false one as none
