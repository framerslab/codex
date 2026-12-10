---
id: af9ea617-6a86-5f78-b5a4-83b54820d02c
slug: solve-a-logarithmic-equation
title: Solve a logarithmic equation
summary: 'To solve an equation with a logarithm such as log_{3}(x − 4) = 4, rewrite it in exponential
  form: x − 4 = 3⁴ = 81, so x = 85.'
extractiveSummary: 'To solve an equation with a logarithm such as log_{3}(x − 4) = 4, rewrite it in exponential
  form: x − 4 = 3⁴ = 81, so x = 85.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-equations
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-equations
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Solve a logarithmic equation

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic equations on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

To solve an equation with a logarithm such as log_{3}(x − 4) = 4, rewrite it in exponential form: x − 4 = 3⁴ = 81, so x = 85. Then check that the input of every logarithm is positive at the answer, because a logarithm of 0 or of a negative number has no value. It is like checking that a key fits the lock before calling the door open.

## Core Rule

For b > 0 and b ≠ 1: log_{b} u = c exactly when u = b^{c}, where u must be positive. Solve u = b^{c}, then keep only answers that make every logarithm's input positive.

## Key Steps

1. Isolate the logarithm on one side.
2. Rewrite log_{b} u = c as u = b^{c}.
3. Solve for x.
4. Check that every logarithm's input is positive at the answer, and that the original equation holds.

## Watch Out

Forgetting the check. log(x − 6) = log(2x − 4) gives x − 6 = 2x − 4, because equal common logarithms have equal inputs, so x = −2; but at x = −2 both inputs are −8, neither logarithm has a value, and the equation has no solution.

## Connections

- **Interactive lesson:** [Solve a logarithmic equation on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation.md)
- **Previous in unit:** [Take a logarithm of both sides](./take-a-logarithm-of-both-sides.md)
- **Next in unit:** [Doubling time and growth equations](./doubling-time-and-growth-equations.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Rewriting a logarithm in exponential form
- **Builds on:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Checking that every logarithm's input is positive
