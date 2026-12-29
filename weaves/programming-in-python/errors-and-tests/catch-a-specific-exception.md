---
id: 46e1994d-ca5d-5572-8a78-dde764226773
slug: catch-a-specific-exception
title: Catch a specific exception
summary: A ticket machine that gets a bent coin gives it back and asks again; it does not shut down.
extractiveSummary: A ticket machine that gets a bent coin gives it back and asks again; it does not shut
  down.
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
  - programming-in-python/errors-and-tests/reduce-it-to-one-input
  - programming-in-python/errors-and-tests/classify-a-failure
  - programming-in-python/files-and-tables/convert-a-column-deliberately
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/errors-and-tests/write-an-expected-result-check
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Catch a specific exception

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Errors and tests on [Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/catch-a-specific-exception/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/catch-a-specific-exception.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A ticket machine that gets a bent coin gives it back and asks again; it does not shut down.

## Core Rule

In `try:` … `except T:`, the try clause runs first. If it raises an exception of type T, or of a type derived from T, the rest of the try clause is skipped, the except clause runs, and when it finishes normally, execution continues after the statement. If it raises no exception, the except clause is skipped. An exception that is neither a T nor of a type derived from T is not handled by that clause and stops the program if nothing else handles it.

## Key Steps

1. Find the line that can fail, and the type it raises, by running it once with a bad input.
2. Put that line under `try:`. In this lesson the lines that need its result go there too; the tutorial also offers an else clause for such lines, which this unit does not use.
3. Write `except` with that type, and under it what the program does instead.
4. Keep the lines the try clause needs, such as reading the reply, before it, and put the lines that run in both cases after the try statement, back at the outer indentation.
5. Run it with a good input and with a bad one, and check both outputs.

## Watch Out

An except clause that names `Exception` catches almost every exception, including a NameError from a misspelled name. A handler that prints a fixed message then prints it for a fault it was never meant to handle. Name the type you expect.

An exception of the named type raised in any line of the try clause, or in a function those lines call, reaches the handler unless something inside has already handled it, so with many lines under `try:`, a handler like the one here, whose message says the reply is not a whole number, prints that message whichever line raised the ValueError, including a line you did not expect to fail. Keep the try clause short: the line that can fail and the few lines that need its result.

## Diagrams

![A table of two replies. For 21, int(reply) gives 21, and the program prints 42, then Done. For ten, int(reply) raises a ValueError, and the program prints the message Not a whole number: ten, then Done once the except clause finishes normally. The row for ten is marked.](./assets/diagrams/catch-a-specific-exception-picture-1.svg)

## Connections

- **Interactive lesson:** [Catch a specific exception on Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/catch-a-specific-exception/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/catch-a-specific-exception.md)
- **Previous in unit:** [Reduce it to one input](./reduce-it-to-one-input.md)
- **Next in unit:** [Write an expected-result check](./write-an-expected-result-check.md)
- **Builds on:** [Classify a failure](../../programming-in-python/errors-and-tests/classify-a-failure.md) — Naming the type of a runtime error from its message
- **Builds on:** [Convert a column deliberately](../../programming-in-python/files-and-tables/convert-a-column-deliberately.md) — int() raising a ValueError on text that is not a whole number
