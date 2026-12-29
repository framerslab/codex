---
id: 9d2aae7c-7199-5d9c-8058-cff7394fa797
slug: trace-a-change-to-a-shared-list
title: Trace a change to a shared list
summary: Two people holding the same shopping list see each other's additions; two copies of the list
  do not.
extractiveSummary: Two people holding the same shopping list see each other's additions; two copies of
  the list do not.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - records-in-a-collection
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- records-in-a-collection
relationships:
  prerequisites: &id001
  - programming-in-python/records-in-a-collection/sort-numbers-and-strings
  - programming-in-python/lists-and-dictionaries/update-an-item-by-index
  - programming-in-python/records-in-a-collection/unpack-a-pair
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/define-your-own-objects/keep-each-objects-own-values
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Trace a change to a shared list

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Records in a collection on [Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two people holding the same shopping list see each other's additions; two copies of the list do not.

## Core Rule

`b = a` binds b to the same list as a, so changes to the list made through either name show through both; `b = a.copy()` makes a separate list. Assigning a new value to b binds b elsewhere and does not change a.

## Key Steps

1. For each assignment from one name to another, draw both names pointing at one list.
2. For each change such as append, change the list once and read it through every name that points to it.
3. For each `= new value`, move only that name's arrow.
4. When a separate list is wanted, use `.copy()`.

## Watch Out

Assigning a list to a second name and then changing it changes the original too: the two names share one list.

`copy` makes a separate outer list, but the items are the same objects; a list inside a list is still shared.

## Diagrams

![A table of three steps. After plan = beds, beds is kale and plan is the same list. After plan.append of pea, beds shows kale and pea, because plan is the same list. In a fresh run that starts again from beds = kale and makes plan with copy, beds stays kale and plan has its own list. The second row is marked.](./assets/diagrams/trace-a-change-to-a-shared-list-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a change to a shared list on Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list.md)
- **Previous in unit:** [Sort numbers and strings](./sort-numbers-and-strings.md)
- **Builds on:** [Update an item by index](../../programming-in-python/lists-and-dictionaries/update-an-item-by-index.md) — Changing a list in place with append
- **Builds on:** [Unpack a pair](../../programming-in-python/records-in-a-collection/unpack-a-pair.md) — A tuple cannot be changed after it is made
- **Comes back in:** [Keep each object's own values](../../programming-in-python/define-your-own-objects/keep-each-objects-own-values.md) — One list reached through several names, so a change made through one name shows through all of them
