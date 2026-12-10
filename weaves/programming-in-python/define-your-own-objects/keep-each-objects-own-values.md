---
id: d515fc71-82f7-5cb1-8109-09ec600a758b
slug: keep-each-objects-own-values
title: Keep each object's own values
summary: Every packet in a box says "seed" on the side, but each has its own name.
extractiveSummary: Every packet in a box says "seed" on the side, but each has its own name.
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
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list
  - programming-in-python/lists-and-dictionaries/update-an-item-by-index
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/define-your-own-objects/build-a-class-on-another
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Keep each object's own values

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Define your own objects on [Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/keep-each-objects-own-values/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/keep-each-objects-own-values.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every packet in a box says "seed" on the side, but each has its own name.

## Core Rule

Assign shared values in the class body and per-object values through `self` in `__init__`; give each object its own list there.

## Key Steps

1. Write a value every object shares in the class body, as in `kind = "seed"`.
2. Write each value an object owns in `__init__`, through `self`, as in `self.name = name`.
3. For a list each object fills, write `self.crops = []` in `__init__`, never `crops = []` in the class body.

## Watch Out

A list written in the class body is one list for every object that has no `crops` of its own: an `append` through one such object changes that list, and every other such object shows the change.

Assigning through an object, as in `pea.kind = "bean"`, does not change the class: it gives `pea` an attribute of its own, found before the class's, and the other objects still read `"seed"`.

## Connections

- **Interactive lesson:** [Keep each object's own values on Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/keep-each-objects-own-values/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/keep-each-objects-own-values.md)
- **Previous in unit:** [Give a class a method](./give-a-class-a-method.md)
- **Next in unit:** [Build a class on another](./build-a-class-on-another.md)
- **Builds on:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — `__init__` storing values on each new object through `self`, and a name read on an object looked for on the object, then in its class
- **Builds on:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — Calling a method through an object, which becomes `self` inside it
- **Builds on:** [Trace a change to a shared list](../../programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list.md) — One list reached through several names, so a change made through one name shows through all of them
- **Builds on:** [Update an item by index](../../programming-in-python/lists-and-dictionaries/update-an-item-by-index.md) — `append` adds an item at the end of a list and changes the list itself
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
