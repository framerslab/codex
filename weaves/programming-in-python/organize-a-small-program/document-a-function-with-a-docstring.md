---
id: 3a90c377-c160-5e35-841c-eec17427cb4b
slug: document-a-function-with-a-docstring
title: Document a function with a docstring
summary: A label on a jar of seeds says what is inside before anyone opens it.
extractiveSummary: A label on a jar of seeds says what is inside before anyone opens it.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - organize-a-small-program
tags:
- computing
- distilled-summary
- organize-a-small-program
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
  - programming-in-python/functions/give-a-repeated-task-a-name
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/organize-a-small-program/trace-the-programs-entry-point
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Document a function with a docstring

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Organize a small program on [Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/document-a-function-with-a-docstring/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/document-a-function-with-a-docstring.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A label on a jar of seeds says what is inside before anyone opens it.

## Core Rule

A string literal that is the first statement of a function's body is its docstring; Python keeps it as the function's `__doc__`. By convention its first line is a short summary that begins with a capital letter and ends with a period.

## Key Steps

1. Right under the `def` line, indented, write the docstring in triple quotes, before any other line of the body.
2. Write the first line as a command saying what the function does or returns, such as `Return the area of a rectangle.`
3. For more detail, leave a blank line, then describe how to call the function, such as an example call and its result.
4. Check it with `print(name.__doc__)`.

## Watch Out

A comment that starts with `#` is not a docstring, and Python skips it: a function whose first statement is not a string has `__doc__` equal to `None`, however many comments explain it. Use a string as the first statement.

A summary that only repeats the function's name and parameters, such as "area(width, length)", does not say what the function is for; the tutorial asks the first line to summarize its purpose without restating the name.

## Diagrams

![A table of the parts of a longer docstring. The first line holds the summary. The second line is blank. The lines after it hold more detail, such as how to call the function. The first row is marked.](./assets/diagrams/document-a-function-with-a-docstring-picture-1.svg)

## Connections

- **Interactive lesson:** [Document a function with a docstring on Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/document-a-function-with-a-docstring/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/document-a-function-with-a-docstring.md)
- **Previous in unit:** [Draw repeatable random numbers](./draw-repeatable-random-numbers.md)
- **Next in unit:** [Trace the program's entry point](./trace-the-programs-entry-point.md)
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — Defining a function with a def line and an indented body
