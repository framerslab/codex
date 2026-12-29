---
id: ce704f3b-a533-5cde-9a0e-1fcc4076c86f
slug: import-a-standard-module
title: Import a standard module
summary: A cook takes a measuring jug from the kitchen drawer instead of making one, and calls it by its
  name.
extractiveSummary: A cook takes a measuring jug from the kitchen drawer instead of making one, and calls
  it by its name.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/organize-a-small-program/read-a-qualified-name
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
  - programming-in-python/organize-a-small-program/trace-the-programs-entry-point
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Import a standard module

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Organize a small program on [Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/import-a-standard-module/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/import-a-standard-module.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cook takes a measuring jug from the kitchen drawer instead of making one, and calls it by its name.

## Core Rule

`import math` binds the name `math`; then `math.sqrt(x)` returns the square root of x, `math.pi` is pi, `math.floor(x)` rounds down and `math.ceil(x)` rounds up to a whole number. Using `math` when no line has bound it raises a NameError.

## Key Steps

1. Write `import math` at the top of the file.
2. Write each function or value from it with the module's name first, such as `math.sqrt(49)`.
3. If the run stops with a NameError for `math`, look for the missing import line.

## Watch Out

`import math` does not make `sqrt` available on its own: `sqrt(49)` after it raises a NameError, because only the name `math` was bound.

`math.floor` always rounds down and `math.ceil` always rounds up, whatever the decimal part: `math.ceil(7.01)` is 8 and `math.floor(7.99)` is 7.

## Diagrams

![A table of three calls after import math. math.sqrt of 49 gives 7.0. math.floor of 7.8, which rounds down, gives 7. math.ceil of 7.2, which rounds up, gives 8. The first row is marked.](./assets/diagrams/import-a-standard-module-picture-1.svg)

## Connections

- **Interactive lesson:** [Import a standard module on Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/import-a-standard-module/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/import-a-standard-module.md)
- **Next in unit:** [Read a qualified name](./read-a-qualified-name.md)
- **Comes back in:** [Read a qualified name](../../programming-in-python/organize-a-small-program/read-a-qualified-name.md) — Importing a module and writing its names after the module's name and a dot
- **Comes back in:** [Draw repeatable random numbers](../../programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md) — Importing a standard module and calling its functions by the module's name
- **Comes back in:** [Trace the program's entry point](../../programming-in-python/organize-a-small-program/trace-the-programs-entry-point.md) — Writing the import lines at the top of a file
- **Comes back in:** [Keep clear of the keywords](../../programming-in-python/readable-code/keep-clear-of-the-keywords.md) — `import math` binds `math`, and you write a name from it with `math.` before it
- **Comes back in:** [Data lifecycle and reproducibility](../../python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility.md) — Factoring reusable data cleaning helpers into Python modules imported cleanly into notebooks.
