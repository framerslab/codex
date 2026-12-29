---
id: c2218d80-0b70-567f-b72c-710ad0ab01e6
slug: the-elimination-method
title: The elimination method
summary: When both equations are in the form ax + by = c, add or subtract them so that one unknown drops
  out.
extractiveSummary: When both equations are in the form ax + by = c, add or subtract them so that one unknown
  drops out.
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
  - college-algebra/systems-of-two-linear-equations/the-substitution-method
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many
  - college-algebra/systems-of-two-linear-equations/writing-a-system-from-a-story
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# The elimination method

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Systems of two linear equations on [Quarry School](https://quarry.school/courses/college-algebra/systems-of-two-linear-equations/the-elimination-method/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/systems-of-two-linear-equations/the-elimination-method.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When both equations are in the form ax + by = c, add or subtract them so that one unknown drops out. In 3x + 2y = 12 and 5x − 2y = 4, the 2y and the −2y cancel when you add: 8x = 16. If no unknown has opposite coefficients yet, multiply one or both equations by numbers that make them opposite first. It is like a balance scale with two loads: adding equal amounts to equal amounts keeps the balance, so the sum of two true equations is true.

## Core Rule

To solve by elimination: multiply one or both equations by nonzero numbers so one unknown's coefficients are opposites, add the equations to eliminate it, solve for the other unknown, then put that value back into an original equation in which the unknown still to be found has a coefficient other than 0. If one equation already gives an unknown's value, such as x = 2, put that value into the other equation instead. If both unknowns cancel, the leftover statement is read as in the lesson on those cases.

## Key Steps

1. Write both equations as ax + by = c, with like terms lined up; if one has only one unknown, such as 2x = 4, solve it first and put that value into the other equation; if the other equation then has no unknown left, a true statement means the other coordinate can be any number (infinitely many solutions) and a false one means no solution.
2. Choose an unknown to eliminate, with coefficients a and b, both not 0. Multiplying the first equation by b and the second by −a always works, making the coefficients ab and −ab; with whole-number coefficients their least common multiple keeps the numbers small, such as 12 for 4 and 6, below their product 24.
3. Add the equations; that unknown cancels. If the other unknown cancels too, read the leftover statement: false means no solution, true means infinitely many.
4. If one unknown is left, solve for it, put it back into an original equation and check the pair in both original equations; if both cancelled, stop at no solution for a false statement, or describe every solution with either original equation for a true one.

## Watch Out

Multiplying only one side of an equation. To use 2(3x − y) = 2 · 7 you must double every term on both sides: 6x − 2y = 14, not 6x − 2y = 7.

## Diagrams

![The graph of y = −1.5x + 6 for x from −1 to 5, solid, beside y = 2.5x − 2, dashed.](./assets/diagrams/the-elimination-method-picture-1.svg)

## Connections

- **Interactive lesson:** [The elimination method on Quarry School](https://quarry.school/courses/college-algebra/systems-of-two-linear-equations/the-elimination-method/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/systems-of-two-linear-equations/the-elimination-method.md)
- **Previous in unit:** [The substitution method](./the-substitution-method.md)
- **Next in unit:** [No solution, or infinitely many](./no-solution-or-infinitely-many.md)
- **Builds on:** [The substitution method](../../college-algebra/systems-of-two-linear-equations/the-substitution-method.md) — Finding the remaining unknown by substituting the first solution into an original equation
- **Comes back in:** [No solution, or infinitely many](../../college-algebra/systems-of-two-linear-equations/no-solution-or-infinitely-many.md) — Adding multiples of the equations to eliminate the unknowns
- **Comes back in:** [Writing a system from a story](../../college-algebra/systems-of-two-linear-equations/writing-a-system-from-a-story.md) — Solving the system by elimination
