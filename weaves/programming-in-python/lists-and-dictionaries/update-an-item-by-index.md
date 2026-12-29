---
id: 4dffaf32-a556-5dba-94e7-6e96adafe90c
slug: update-an-item-by-index
title: Update an item by index
summary: A whiteboard of scores can be wiped and rewritten, one cell at a time, and a new row can be added
  at the bottom.
extractiveSummary: A whiteboard of scores can be wiped and rewritten, one cell at a time, and a new row
  can be added at the bottom.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - lists-and-dictionaries
tags:
- computing
- distilled-summary
- lists-and-dictionaries
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/lists-and-dictionaries/look-up-a-key
  - programming-in-python/records-in-a-collection/sort-numbers-and-strings
  - programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list
  - programming-in-python/define-your-own-objects/keep-each-objects-own-values
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Update an item by index

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Lists and dictionaries on [Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/update-an-item-by-index/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/update-an-item-by-index.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A whiteboard of scores can be wiped and rewritten, one cell at a time, and a new row can be added at the bottom.

## Core Rule

A list is mutable. `a[i] = v` replaces the item at index `i` with `v` and keeps the length; `a.append(v)` adds `v` at the end and makes the list one item longer. A string is immutable: assigning to one of its characters raises a TypeError.

## Key Steps

1. Write the list with each index under its item.
2. Before `name[i] = value`, check that index `i` names an item: for a list of n items, from 0 up to n - 1, or from -1 back to -n counting from the end.
3. For `name[i] = value`, cross out the item at index `i` and write the new value there.
4. For `name.append(value)`, write the value after the last item and add 1 to the length.
5. Print the list to see its items after the changes, and print `len()` of it to see how many items it holds.

## Watch Out

Assigning the result of `append` to the list's name loses that name for the list. `append` changes the list and gives back `None`, so after `scores = scores.append(10)` the list has grown, but `scores` names `None`.

To add an item, use `append`, not an index one past the end: `scores[3] = 10` on a list of three items stops with an IndexError.

## Diagrams

![A table of the list scores after each line. At the start it holds 7, 4 and 9, three items. After scores\[1\] = 6 it holds 7, 6 and 9, still three. After scores.append(10) it holds 7, 6, 9 and 10, four items. The row for scores\[1\] = 6 is marked.](./assets/diagrams/update-an-item-by-index-picture-1.svg)

## Connections

- **Interactive lesson:** [Update an item by index on Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/update-an-item-by-index/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/update-an-item-by-index.md)
- **Previous in unit:** [Build an ordered list](./build-an-ordered-list.md)
- **Next in unit:** [Look up a key](./look-up-a-key.md)
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — Using a list index to select the item that changes
- **Comes back in:** [Sort numbers and strings](../../programming-in-python/records-in-a-collection/sort-numbers-and-strings.md) — A list is mutable: a method can change it in place
- **Comes back in:** [Trace a change to a shared list](../../programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list.md) — Changing a list in place with append
- **Comes back in:** [Keep each object's own values](../../programming-in-python/define-your-own-objects/keep-each-objects-own-values.md) — `append` adds an item at the end of a list and changes the list itself
