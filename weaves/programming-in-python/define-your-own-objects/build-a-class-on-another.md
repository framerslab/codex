---
id: a2c6c659-3c6e-5819-870c-56b9f3c17a96
slug: build-a-class-on-another
title: Build a class on another
summary: A herb packet is a seed packet with one more instruction on the back.
extractiveSummary: A herb packet is a seed packet with one more instruction on the back.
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
  - programming-in-python/define-your-own-objects/keep-each-objects-own-values
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/decisions/ask-a-true-or-false-question
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/define-your-own-objects/override-a-method
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Build a class on another

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Define your own objects on [Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/build-a-class-on-another/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/build-a-class-on-another.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A herb packet is a seed packet with one more instruction on the back.

## Core Rule

`class D(B):` derives D from B; a name not found on a D object or in D is looked up in B. `isinstance(obj, B)` is True for an instance of B or of a class derived from it.

## Key Steps

1. Write the base class's name in parentheses after the new class's name, as in `class Herb(Seed):`.
2. Write in the derived class only what is new, such as a `cuttings` method.
3. To find where a name comes from, look on the object, then in its class, then in the base class.

## Watch Out

Inheritance goes one way: a derived class has its base's methods, but the base class does not gain the derived class's.

`isinstance(basil, Seed)` is True even though basil was made by Herb; ask `isinstance(basil, Herb)` to know it is a Herb.

## Connections

- **Interactive lesson:** [Build a class on another on Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/build-a-class-on-another/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/build-a-class-on-another.md)
- **Previous in unit:** [Keep each object's own values](./keep-each-objects-own-values.md)
- **Next in unit:** [Override a method](./override-a-method.md)
- **Builds on:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — Calling a method through an object, which becomes `self` inside it
- **Builds on:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — Calling a class runs `__init__`, and a name is looked up on the object, then in its class, and a name found on neither raises an AttributeError
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — A question Python works out gives back one of the two Boolean values, `True` or `False`
- **Comes back in:** [Override a method](../../programming-in-python/define-your-own-objects/override-a-method.md) — Looking a name up in the derived class and then in its base class
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
