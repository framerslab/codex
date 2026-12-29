---
id: 0a468739-ece4-5bf5-b84e-af5adad5855a
slug: make-an-object-from-a-class
title: Make an object from a class
summary: A printed form for a seed packet has blanks for a name and a count; each packet you fill in is
  a separate copy.
extractiveSummary: A printed form for a seed packet has blanks for a name and a count; each packet you
  fill in is a separate copy.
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
  - programming-in-python/functions/pass-an-argument
  - programming-in-python/functions/give-a-repeated-task-a-name
  - programming-in-python/functions/trace-a-local-name
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/define-your-own-objects/keep-each-objects-own-values
  - programming-in-python/define-your-own-objects/build-a-class-on-another
  - data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Make an object from a class

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Define your own objects on [Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/make-an-object-from-a-class/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/make-an-object-from-a-class.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A printed form for a seed packet has blanks for a name and a count; each packet you fill in is a separate copy.

## Core Rule

`class Name:` defines a class; `Name(args)` makes a new instance and, when the class defines or inherits `__init__`, runs `__init__(self, args)` on it; `obj.attr` reads an attribute, looked for on the object and then in its class.

## Key Steps

1. Write `class Seed:` and, indented under it, `def __init__(self, name, packets):` with one line per value, such as `self.name = name`.
2. Make an object by calling the class with the values `__init__` takes after `self`, as in `kale = Seed("kale", 3)`.
3. Read a value with the object's name, a dot and the attribute, as in `kale.packets`.

## Watch Out

`kale = Seed` without parentheses makes no object: it binds `kale` to the class itself. The parentheses call the class.

Inside `__init__`, `name = name` without `self.` sets nothing on the object; only `self.name = name` makes the attribute.

## Diagrams

![A table of three expressions. kale.name is the string kale. kale.packets is 3. pea.packets is 12, because pea is a separate object made from the same class. The third row is marked.](./assets/diagrams/make-an-object-from-a-class-picture-1.svg)

## Connections

- **Interactive lesson:** [Make an object from a class on Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/make-an-object-from-a-class/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/make-an-object-from-a-class.md)
- **Next in unit:** [Give a class a method](./give-a-class-a-method.md)
- **Builds on:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — Passing the values written in a call to a function's parameters
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — A function's name followed by parentheses calls it; the name alone does not
- **Builds on:** [Trace a local name](../../programming-in-python/functions/trace-a-local-name.md) — A parameter, and any name a function's body assigns, is local to one call and ends with it
- **Comes back in:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — An object made from a class, with attributes stored on it
- **Comes back in:** [Keep each object's own values](../../programming-in-python/define-your-own-objects/keep-each-objects-own-values.md) — `__init__` storing values on each new object through `self`, and a name read on an object looked for on the object, then in its class
- **Comes back in:** [Build a class on another](../../programming-in-python/define-your-own-objects/build-a-class-on-another.md) — Calling a class runs `__init__`, and a name is looked up on the object, then in its class, and a name found on neither raises an AttributeError
- **Comes back in:** [Arrays, linked lists and two pointers](../../data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md) — Instantiates Node objects from a custom Python class to link values by reference.
