---
id: e44cf50f-e460-5789-80f2-97550d2fe244
slug: pass-an-argument
title: Pass an argument
summary: A printed invitation leaves a blank after the word Dear.
extractiveSummary: A printed invitation leaves a blank after the word Dear.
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
  prerequisites: &id001
  - programming-in-python/functions/give-a-repeated-task-a-name
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/functions/return-a-result
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/readable-code/name-things-the-pep-8-way
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Pass an argument

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Functions on [Quarry School](https://quarry.school/courses/programming-in-python/functions/pass-an-argument/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/pass-an-argument.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A printed invitation leaves a blank after the word Dear. The printer makes one design, and each copy gets a different name written into the blank.

## Core Rule

A parameter is a name in the parentheses of a `def` line, and an argument is a value in the parentheses of a call. For the calls in this unit, Python works out the arguments, ties them to the parameters in order and then runs the body. For the functions defined in this unit, a call with fewer arguments than parameters stops with a TypeError.

## Key Steps

1. Find the value in the body that should change from call to call.
2. Give that value a name and write the name inside the parentheses of the `def` line. For two values, write two names with a comma between them.
3. Use the names in the body where the values were.
4. In each call, write the values inside the parentheses in the same order as the names.
5. Trace a call by writing each parameter with the argument it received, then running the body with those values.

## Watch Out

Arguments in the wrong order are the quiet mistake. `label(3, "pens")` is a legal call, and the program displays `pens x 3`. Check each call against the order of the names in the `def` line.

A second slip is to put quotation marks around a parameter's name in the body. Quotation marks make text, so `print("name")` displays the word name for every guest. Write the name without quotation marks, or inside the braces of an f-string, to use the value it holds.

## Connections

- **Interactive lesson:** [Pass an argument on Quarry School](https://quarry.school/courses/programming-in-python/functions/pass-an-argument/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/pass-an-argument.md)
- **Previous in unit:** [Give a repeated task a name](./give-a-repeated-task-a-name.md)
- **Next in unit:** [Return a result](./return-a-result.md)
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — Calling a defined function so its body runs
- **Comes back in:** [Return a result](../../programming-in-python/functions/return-a-result.md) — Following a value from an argument into a function call
- **Comes back in:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — Passing the values written in a call to a function's parameters
- **Comes back in:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — Tying the arguments of a call to the parameters in order
- **Comes back in:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — A call's argument fills the def line's parameter
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — Arguments fill the parameters in order
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
