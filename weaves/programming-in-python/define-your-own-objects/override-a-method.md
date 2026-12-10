---
id: d9d7094f-8f5d-5390-b036-67de3d451c8b
slug: override-a-method
title: Override a method
summary: A herb packet keeps the seed packet's layout but prints its own description.
extractiveSummary: A herb packet keeps the seed packet's layout but prints its own description.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - define-your-own-objects
tags:
- computing
- define-your-own-objects
- distilled-summary
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/define-your-own-objects/build-a-class-on-another
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/functions/return-a-result
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Override a method

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Define your own objects on [Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/override-a-method/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/override-a-method.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A herb packet keeps the seed packet's layout but prints its own description.

## Core Rule

A method defined in the derived class overrides the base class's method of the same name; `Base.method(self, args)` calls the base version with the object and any other arguments it takes.

## Key Steps

1. In the derived class, write a `def` with the same name as the base method.
2. To build on the base version, call it as `Seed.describe(self)` and use what it returns.
3. To predict a call, look on the object, then in its class, then in the base class.

## Watch Out

Overriding replaces the base method for that class: Herb's `describe` does not run Seed's unless it calls the base version, as in `Seed.describe(self)`.

Calling `Seed.describe()` without `self` passes no object, so it raises a TypeError; the base version needs the object as its first argument.

## Connections

- **Interactive lesson:** [Override a method on Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/override-a-method/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/override-a-method.md)
- **Previous in unit:** [Build a class on another](./build-a-class-on-another.md)
- **Builds on:** [Build a class on another](../../programming-in-python/define-your-own-objects/build-a-class-on-another.md) — Looking a name up in the derived class and then in its base class
- **Builds on:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — Calling a method through its class with the object passed as the first argument
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — Using the value a call returns in an expression
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
