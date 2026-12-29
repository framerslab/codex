---
id: aec5a25c-b419-5262-86e0-9860e851d6d8
slug: trace-a-local-name
title: Trace a local name
summary: A workshop lends each visitor a tray of tools at the door.
extractiveSummary: A workshop lends each visitor a tray of tools at the door.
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
  - programming-in-python/functions/return-a-result
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/functions/compose-two-small-functions
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - programming-in-python/readable-code/name-things-the-pep-8-way
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Trace a local name

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Functions on [Quarry School](https://quarry.school/courses/programming-in-python/functions/trace-a-local-name/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/trace-a-local-name.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A workshop lends each visitor a tray of tools at the door. The visitor uses the tools inside and hands the tray back on the way out. The next visitor gets a fresh tray, and nothing on a tray leaves the workshop.

## Core Rule

A parameter, and any name assigned anywhere in a function's body, is local to one call of that function. A name that is neither a parameter nor assigned in the body is looked up among the global names, and after those among Python's built-in names. An assignment in the body makes or changes a local name and leaves a global name of the same spelling as it was. Outside the function the local names do not exist.

## Key Steps

1. Draw two columns for names: one for the file's global names and one for the call's local names.
2. At a call, start a fresh local column and write each parameter in it with the argument it received.
3. When the body uses a parameter or a name that it assigns, read it from the local column. If that local name has no value yet on that line, the program stops with an UnboundLocalError. For any other name, read the global column, and after that Python's built-in names such as `print`.
4. At an assignment inside the body, first work out the right side, reading each name as the step before says. Then write or change the name on the left in the local column. Leave the global column alone.
5. At a return line, work out the value to give back while the local column is still there.

## Watch Out

The common surprise is expecting an assignment inside a function to change a global name. In the counter program the global `count` still holds `5` after `reset()` has run. To change a value for the rest of the program, have the function return the new value and assign it at the call. With a `reset` whose body ends in `return 0`, the line `count = reset()` gives the global `count` the value `0`.

A sharper form of the same slip is a line such as `count = count + 1` inside a function, with `count` assigned only at the margin. The assignment makes `count` local, so the right side asks for a local name that has no value yet, and the program stops with an UnboundLocalError, which is a kind of NameError. Pass the value in as an argument and return the result.

## Diagrams

![A table of two names that are both spelled count. The local count holds 0 inside the function reset and is gone after the call. The global count is not changed inside reset and holds 5 after the call. The row for the global name is marked.](./assets/diagrams/trace-a-local-name-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a local name on Quarry School](https://quarry.school/courses/programming-in-python/functions/trace-a-local-name/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/trace-a-local-name.md)
- **Previous in unit:** [Return a result](./return-a-result.md)
- **Next in unit:** [Compose two small functions](./compose-two-small-functions.md)
- **Comes back in:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — A parameter, and any name a function's body assigns, is local to one call and ends with it
- **Comes back in:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — A name used in a function's body is local when the body assigns it, and is otherwise looked up among the global names
- **Comes back in:** [Keep clear of the keywords](../../programming-in-python/readable-code/keep-clear-of-the-keywords.md) — Python looks a name up among local, then global, then built-in names
- **Comes back in:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — A function reading a name bound at the top level of the file
