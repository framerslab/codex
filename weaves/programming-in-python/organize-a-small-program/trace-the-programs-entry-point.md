---
id: 0a0fe39b-f11c-5228-9b2e-20980a9b752e
slug: trace-the-programs-entry-point
title: Trace the program's entry point
summary: A play starts when the curtain rises, not when the actors learn their lines.
extractiveSummary: A play starts when the curtain rises, not when the actors learn their lines.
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
  - programming-in-python/organize-a-small-program/document-a-function-with-a-docstring
  - programming-in-python/functions/give-a-repeated-task-a-name
  - programming-in-python/decisions/choose-a-branch
  - programming-in-python/organize-a-small-program/import-a-standard-module
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Trace the program's entry point

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Organize a small program on [Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/trace-the-programs-entry-point/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/trace-the-programs-entry-point.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A play starts when the curtain rises, not when the actors learn their lines.

## Core Rule

In the file Python runs, `__name__` is `'__main__'`, and in an imported module it is the module's name; code under `if __name__ == "__main__":` runs only when the file is run as a program.

## Key Steps

1. Put the import lines at the top, then the function definitions.
2. Put the program's steps in a function named `main`.
3. End the file with `if __name__ == "__main__":` and, indented under it, `main()`.
4. To trace it, run the top-level lines in order, skip each function body when its def line runs, and enter a body only when the function is called.

## Watch Out

Removing the test together with its call means main's body never runs, though the other top-level lines still do; a call placed before `def main():` raises a NameError, because `main` is not yet defined.

The test compares with the string `"__main__"`, two underscores on each side: in the file you run, `__name__ == "main"` is False.

## Connections

- **Interactive lesson:** [Trace the program's entry point on Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/trace-the-programs-entry-point/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/trace-the-programs-entry-point.md)
- **Previous in unit:** [Document a function with a docstring](./document-a-function-with-a-docstring.md)
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — A def line defines a function without running its body; a call runs it
- **Builds on:** [Choose a branch](../../programming-in-python/decisions/choose-a-branch.md) — An if test that runs its block only when the condition is true
- **Builds on:** [Import a standard module](../../programming-in-python/organize-a-small-program/import-a-standard-module.md) — Writing the import lines at the top of a file
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
