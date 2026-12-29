---
id: b2c39b48-0ace-5274-a619-c74519860fe6
slug: classify-a-failure
title: Classify a failure
summary: A car that will not start, a car that stalls on the road and a car that drives to the wrong town
  have different faults, and each is looked for in a different place.
extractiveSummary: A car that will not start, a car that stalls on the road and a car that drives to the
  wrong town have different faults, and each is looked for in a different place.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/errors-and-tests/reduce-it-to-one-input
  - programming-in-python/errors-and-tests/catch-a-specific-exception
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Classify a failure

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Errors and tests on [Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/classify-a-failure/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/classify-a-failure.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A car that will not start, a car that stalls on the road and a car that drives to the wrong town have different faults, and each is looked for in a different place.

## Core Rule

A syntax error stops a program before any line runs and is reported as SyntaxError or one of its kinds, such as IndentationError. A runtime error that nothing handles stops the program at the line where it happens, and after the traceback the message gives the exception's type. A run that ends with no error message but prints a wrong answer has a fault Python does not report.

## Key Steps

1. Run the program and note whether it ended with a message, and whether any output came before it.
2. If the message names SyntaxError or one of its kinds, such as IndentationError, no line of the file ran: look at the line it shows and the line before it.
3. If the message names another type, it is a runtime error, even when it stops the first line before any output: read the summary after the traceback, the type and then any detail.
4. If the program ended with no message, work out the answer by hand and compare it with the output.
5. Write down the kind of failure before changing any code.

## Watch Out

The arrows of a syntax error point where Python noticed the problem, which is not always the place to fix: in the tutorial's example they point at `print()`, and the missing colon comes right before it. Check the text before the arrows, and the line above.

A program that ends with no message is not shown to be right. Check one answer by hand before trusting it.

## Diagrams

![A table of three kinds of failure. A syntax error shows before the first line runs, and its clue is SyntaxError or a kind of it, such as IndentationError. A runtime error that nothing handles shows at one line while the program runs, and after the traceback the message gives its type. A wrong result shows in the output, with no message. The exception row is marked.](./assets/diagrams/classify-a-failure-picture-1.svg)

## Connections

- **Interactive lesson:** [Classify a failure on Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/classify-a-failure/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/classify-a-failure.md)
- **Next in unit:** [Reduce it to one input](./reduce-it-to-one-input.md)
- **Comes back in:** [Reduce it to one input](../../programming-in-python/errors-and-tests/reduce-it-to-one-input.md) — Telling a runtime error and a wrong answer from a syntax error
- **Comes back in:** [Catch a specific exception](../../programming-in-python/errors-and-tests/catch-a-specific-exception.md) — Naming the type of a runtime error from its message
