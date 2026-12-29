---
id: c1a812a1-b2d5-5e3b-8712-b7a85685d24c
slug: read-a-qualified-name
title: Read a qualified name
summary: A letter reaches the right Sam because the address names the house as well as the person.
extractiveSummary: A letter reaches the right Sam because the address names the house as well as the person.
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
  - programming-in-python/organize-a-small-program/import-a-standard-module
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Read a qualified name

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Organize a small program on [Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/read-a-qualified-name/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/read-a-qualified-name.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A letter reaches the right Sam because the address names the house as well as the person.

## Core Rule

`import math` binds `math`, and you write `math.sqrt`; `from math import sqrt` binds `sqrt` only, and you write `sqrt`; `import math as m` binds the module to `m`, and you write `m.sqrt`. A name that Python cannot find, because nothing bound it, raises a NameError.

## Key Steps

1. Read the import lines at the top of the file first.
2. For each name that comes from a module, find the import line that binds it: the module's name or its `as` name before a dot, or a name listed after `import` in a `from` line.
3. Write each name the way its import line allows, and keep the qualified form when the source of a name should stay clear.

## Watch Out

In a file where nothing binds the name `math`, `from math import sqrt` lets `sqrt(16)` work, while `math.sqrt(16)` raises a NameError.

`from math import *` brings in every public name of the module at once; the tutorial calls it frowned upon, because it often makes code hard to read, and warns that the names it adds are unknown and can hide names you have defined.

## Diagrams

![A table of three forms of import. import math binds math, and you write math.sqrt of 16. from math import sqrt binds sqrt, and you write sqrt of 16 with no module name. import math as m binds m, and you write m.sqrt of 16. The second row is marked.](./assets/diagrams/read-a-qualified-name-picture-1.svg)

## Connections

- **Interactive lesson:** [Read a qualified name on Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/read-a-qualified-name/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/read-a-qualified-name.md)
- **Previous in unit:** [Import a standard module](./import-a-standard-module.md)
- **Next in unit:** [Draw repeatable random numbers](./draw-repeatable-random-numbers.md)
- **Builds on:** [Import a standard module](../../programming-in-python/organize-a-small-program/import-a-standard-module.md) — Importing a module and writing its names after the module's name and a dot
