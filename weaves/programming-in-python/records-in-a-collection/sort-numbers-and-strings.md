---
id: d931b1a1-cbd7-552a-9b01-1e0e7e6f3754
slug: sort-numbers-and-strings
title: Sort numbers and strings
summary: A clerk can hand you a sorted copy of a list, or reorder the list on the desk itself.
extractiveSummary: A clerk can hand you a sorted copy of a list, or reorder the list on the desk itself.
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
  - programming-in-python/records-in-a-collection/keep-an-index-with-enumerate
  - programming-in-python/decisions/ask-a-true-or-false-question
  - programming-in-python/lists-and-dictionaries/update-an-item-by-index
  - programming-in-python/records-in-a-collection/read-a-list-of-records
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Sort numbers and strings

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Records in a collection on [Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/sort-numbers-and-strings/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/sort-numbers-and-strings.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A clerk can hand you a sorted copy of a list, or reorder the list on the desk itself.

## Core Rule

`sorted(seq)` returns a new sorted list and leaves `seq` unchanged; `lst.sort()` sorts `lst` in place and returns `None`; `reverse=True` gives descending order. Strings and tuples are compared item by item, characters by their code points.

## Key Steps

1. To keep the original order too, write `new = sorted(old)`.
2. To reorder the list itself, write `old.sort()` on a line of its own, with no `=` before it.
3. Add `reverse=True` inside the parentheses, a keyword argument, for largest first.

## Watch Out

`counts = counts.sort()` sorts the list and then binds `counts` to the `None` that sort returns, so the name no longer reaches the sorted list.

Typed names in mixed case do not sort alphabetically by letter alone: `"Pea"` sorts before `"kale"`.

## Connections

- **Interactive lesson:** [Sort numbers and strings on Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/sort-numbers-and-strings/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/sort-numbers-and-strings.md)
- **Previous in unit:** [Keep an index with enumerate](./keep-an-index-with-enumerate.md)
- **Next in unit:** [Trace a change to a shared list](./trace-a-change-to-a-shared-list.md)
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — Comparing two numbers or two strings by order
- **Builds on:** [Update an item by index](../../programming-in-python/lists-and-dictionaries/update-an-item-by-index.md) — A list is mutable: a method can change it in place
- **Builds on:** [Read a list of records](../../programming-in-python/records-in-a-collection/read-a-list-of-records.md) — A list of records, one tuple per record
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
