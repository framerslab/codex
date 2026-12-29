---
id: a10973a0-6b7f-5b87-b085-16ce52f5390b
slug: from-general-form-to-vertex-form
title: From general form to vertex form
summary: '**The big picture:** You will rewrite a quadratic so its vertex is visible.'
extractiveSummary: '**The big picture:** You will rewrite a quadratic so its vertex is visible.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - quadratic-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quadratic-functions
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/quadratic-functions/domain-and-range-of-a-quadratic
  - college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# From general form to vertex form

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Quadratic functions on [Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/from-general-form-to-vertex-form/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/from-general-form-to-vertex-form.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** You will rewrite a quadratic so its vertex is visible. Completing the square keeps every output the same. This uses the vertex form from the last lesson. Next, the vertex will tell you which outputs are possible.

## Core Rule

General form: f(x) = ax² + bx + c, with a ≠ 0. Completing the square turns it into f(x) = a(x + [[b|2a]])² + c − [[b²|4a]]. So the vertex (h, k) has h = −[[b|2a]] and k = f(h). The number a is the same in both forms.

## Key Steps

1. Use the completing-the-square rule on f(x) = 2x² − 12x + 13. Factor 2 from the two x terms to get 2(x² − 6x) + 13. Completing the square needs a bare x² inside the parentheses; the 13 stays outside.
2. Find the missing term: half of −6 is −3, and (−3)² = 9. Since (x − 3)² = x² − 6x + 9, adding 9 completes the square.
3. Preserve the value by adding and subtracting the same number: 2(x² − 6x + 9 − 9) + 13. The added 9 and subtracted 9 cancel.
4. Rewrite the square and distribute the outside 2: 2(x − 3)² − 18 + 13. The subtracted 9 becomes −18 because it was inside the factor of 2.
5. Combine −18 + 13 = −5 to get 2(x − 3)² − 5. By the vertex form rule, h = 3 and k = −5, so the vertex is (3, −5).

## Watch Out

Wrong: move the subtracted square outside unchanged. Right: multiply it by a as it leaves the bracket.

## Diagrams

![The graph of y = 2(x − 3)² − 5 for x from −1 to 7, with the vertex marked.](./assets/diagrams/from-general-form-to-vertex-form-picture-1.svg)

## Connections

- **Interactive lesson:** [From general form to vertex form on Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/from-general-form-to-vertex-form/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/from-general-form-to-vertex-form.md)
- **Previous in unit:** [The vertex form f(x) = a(x - h)^2 + k](./the-vertex-form-f-x-a-x-h-2-k.md)
- **Next in unit:** [Domain and range of a quadratic](./domain-and-range-of-a-quadratic.md)
- **Builds on:** [The vertex form f(x) = a(x - h)^2 + k](../../college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k.md) — Rewriting toward vertex form, whose turning point is visible
- **Comes back in:** [Domain and range of a quadratic](../../college-algebra/quadratic-functions/domain-and-range-of-a-quadratic.md) — Finding the vertex input from the general form
- **Comes back in:** [Largest and smallest values in a word problem](../../college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem.md) — Finding the vertex input as −b over 2a
