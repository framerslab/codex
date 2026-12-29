---
id: ed35e932-3d5f-5ab6-ae4f-785232b1d951
slug: reduce-it-to-one-input
title: Reduce it to one input
summary: A mechanic who hears a rattle on a long drive tries one road at a time until one short stretch
  makes it every time.
extractiveSummary: A mechanic who hears a rattle on a long drive tries one road at a time until one short
  stretch makes it every time.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - errors-and-tests
tags:
- computing
- distilled-summary
- errors-and-tests
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/errors-and-tests/classify-a-failure
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/errors-and-tests/catch-a-specific-exception
  - programming-in-python/errors-and-tests/keep-a-regression-case
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Reduce it to one input

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Errors and tests on [Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/reduce-it-to-one-input/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/reduce-it-to-one-input.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A mechanic who hears a rattle on a long drive tries one road at a time until one short stretch makes it every time.

## Core Rule

In this lesson, to reduce a failure is to find a small input that fails the same way and that no single removal of an input or a line can shrink: the same exception at the same operation, or the same wrong answer. For a runtime error, the message after the traceback names the exception, and the traceback shows where it happened.

## Key Steps

1. Write down how it fails. For a runtime error, that is its type, from the summary after the traceback. For a wrong answer, it is the wrong answer beside the right one. This lesson reduces runtime errors and wrong answers; for a SyntaxError, use the last lesson's steps.
2. Find the step that fails. For a runtime error, in a program where each step prints one line only after it finishes and nothing else prints, as the loop here does, and the traceback points inside those steps, it is the step after the last line of output, or the first step if nothing printed. Otherwise, the traceback shows the line where the runtime error happened. For a wrong answer, start from the first value that differs from the hand answer and look at the steps that produced it.
3. Remove inputs or lines of code one at a time, keeping that step, and run the program after each removal.
4. If a removal makes the failure go away or change, put that input or line of code back and remove another.
5. When a loop is left running over one value, replace the loop with one call on that value, and run the program again to check that it fails the same way.

## Watch Out

Changing several things at once loses track of the cause. Remove one input or one line at a time, and run again after each change.

A smaller program that fails with a different type, or at a different line, may not be showing the same failure. For a runtime error, the traceback shows the line where the run stopped. A SyntaxError shows its line in the syntax message. Keep the version that stops at the same operation as the original, here the division in `share`.

## Diagrams

![A table of the calls the loop makes. share(12, 4) gives 3. share(12, 2) gives 6. share(12, 0) stops the program with a ZeroDivisionError, a division by zero. share(12, 3) never runs. The row for share(12, 0) is marked.](./assets/diagrams/reduce-it-to-one-input-picture-1.svg)

## Connections

- **Interactive lesson:** [Reduce it to one input on Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/reduce-it-to-one-input/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/reduce-it-to-one-input.md)
- **Previous in unit:** [Classify a failure](./classify-a-failure.md)
- **Next in unit:** [Catch a specific exception](./catch-a-specific-exception.md)
- **Builds on:** [Classify a failure](../../programming-in-python/errors-and-tests/classify-a-failure.md) — Telling a runtime error and a wrong answer from a syntax error
- **Comes back in:** [Keep a regression case](../../programming-in-python/errors-and-tests/keep-a-regression-case.md) — Keeping the small failing input the reduction found
