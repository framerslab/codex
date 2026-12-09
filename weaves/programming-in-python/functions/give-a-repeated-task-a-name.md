---
id: 50d1d226-1222-5ab9-88de-5aad999ff61b
slug: give-a-repeated-task-a-name
title: Give a repeated task a name
summary: A recipe card titled Tea sits in a kitchen drawer.
extractiveSummary: A recipe card titled Tea sits in a kitchen drawer.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - functions
tags:
- computing
- distilled-summary
- functions
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/functions/pass-an-argument
  - programming-in-python/organize-a-small-program/document-a-function-with-a-docstring
  - programming-in-python/organize-a-small-program/trace-the-programs-entry-point
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/readable-code/name-things-the-pep-8-way
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Give a repeated task a name

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Functions on [Quarry School](https://quarry.school/courses/programming-in-python/functions/give-a-repeated-task-a-name/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/give-a-repeated-task-a-name.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A recipe card titled Tea sits in a kitchen drawer. Writing the card makes no tea. When someone says to make tea, the cook takes out the card and follows its steps, and the card is there again the next time.

## Core Rule

A `def` line and its indented body define a function without running the body. The functions of this lesson have no parameters. Once such a function has been defined, a call, written as its name followed by an empty pair of parentheses, runs the body from its first line. When the body finishes, the program carries on from the place of the call. Each such call runs the body once.

## Key Steps

1. Find the lines that the program needs in more than one place.
2. Write `def`, a name that says what the lines do, an empty pair of parentheses and a colon.
3. Put the lines under the `def` line and indent them one more level, four spaces, keeping any deeper indentation they already have.
4. Leave the indented block, and write the function's name with parentheses at each place where the lines should run.
5. Trace the program: skip the body at the `def` line, and run the body at each call.

## Watch Out

The parentheses make the call. On a line below the function's definition, the name alone, `show_banner` with no parentheses, does not call it. The file displays no banner and reports no error. Check for the parentheses when a function seems to do nothing.

The body belongs to the function only while it is indented. A print line at the margin, after the body, is not part of the function. It runs once, when Python reaches it, and not at each call.

## Connections

- **Interactive lesson:** [Give a repeated task a name on Quarry School](https://quarry.school/courses/programming-in-python/functions/give-a-repeated-task-a-name/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/give-a-repeated-task-a-name.md)
- **Next in unit:** [Pass an argument](./pass-an-argument.md)
- **Comes back in:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — Calling a defined function so its body runs
- **Comes back in:** [Document a function with a docstring](../../programming-in-python/organize-a-small-program/document-a-function-with-a-docstring.md) — Defining a function with a def line and an indented body
- **Comes back in:** [Trace the program's entry point](../../programming-in-python/organize-a-small-program/trace-the-programs-entry-point.md) — A def line defines a function without running its body; a call runs it
- **Comes back in:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — A function's name followed by parentheses calls it; the name alone does not
- **Comes back in:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — Defining a function with def and calling it
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — An indented body belongs to its def line
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
