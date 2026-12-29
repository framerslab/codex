---
id: fb702c4b-be6e-5f3e-93d9-79c1b780e7e8
slug: build-an-ordered-list
title: Build an ordered list
summary: A queue at a counter has a first person, a second and so on, and each person keeps a place in
  line.
extractiveSummary: A queue at a counter has a first person, a second and so on, and each person keeps
  a place in line.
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
  - programming-in-python/quantities-and-text/index-and-slice-a-label
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/lists-and-dictionaries/update-an-item-by-index
  - programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster
  - programming-in-python/records-in-a-collection/read-a-list-of-records
  - programming-in-python/records-in-a-collection/keep-an-index-with-enumerate
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Build an ordered list

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Lists and dictionaries on [Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/build-an-ordered-list/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/build-an-ordered-list.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A queue at a counter has a first person, a second and so on, and each person keeps a place in line.

## Core Rule

A list is written as values between square brackets, separated by commas, and keeps them in order. `a[i]` gives the item at index `i`, counted from 0; `a[-1]` gives the last item; `len(a)` gives the number of items. An index from `len(a)` up raises an IndexError.

## Key Steps

1. Write the items in order between square brackets, separated by commas.
2. Number the items from 0 under the list as you trace it.
3. Before reading an item, check its index against the length: in a list that is not empty, the largest index is one less than `len()`, and an empty list has no item to read.
4. To read an item, use its number in square brackets after the list's name. Use -1 for the last item.
5. To work through every item, write a for loop over the list.

## Watch Out

The usual slip is counting from 1. In a list of 3 items, `queue[3]` is not the last item: it is past the end, and the program stops with an IndexError. Use `queue[2]`, or `queue[-1]`.

Square brackets do two jobs here. In `["Ada", "Ben"]` they make a list; after a name, as in `queue[0]`, they read an item.

## Diagrams

![A table of the list queue. Index 0 holds Ada, the first item. Index 1 holds Ben. Index 2 holds Cy, which index -1 also gives. The row for index 0 is marked.](./assets/diagrams/build-an-ordered-list-picture-1.svg)

## Connections

- **Interactive lesson:** [Build an ordered list on Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/build-an-ordered-list/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/build-an-ordered-list.md)
- **Next in unit:** [Update an item by index](./update-an-item-by-index.md)
- **Builds on:** [Index and slice a label](../../programming-in-python/quantities-and-text/index-and-slice-a-label.md) — Reading a sequence position by a zero-based index
- **Comes back in:** [Update an item by index](../../programming-in-python/lists-and-dictionaries/update-an-item-by-index.md) — Using a list index to select the item that changes
- **Comes back in:** [Choose a list or dictionary for a roster](../../programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster.md) — Looking up a list member by position
- **Comes back in:** [Read a list of records](../../programming-in-python/records-in-a-collection/read-a-list-of-records.md) — Reading a list item by its index, counted from 0
- **Comes back in:** [Keep an index with enumerate](../../programming-in-python/records-in-a-collection/keep-an-index-with-enumerate.md) — A list's indexes, counted from 0
- **Comes back in:** [Keep clear of the keywords](../../programming-in-python/readable-code/keep-clear-of-the-keywords.md) — `len(a)` gives the number of items in a list
- **Comes back in:** [Arrays, linked lists and two pointers](../../data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md) — Connects Python list indexing and appending to underlying contiguous dynamic array complexity.
