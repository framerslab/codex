---
id: a27b2762-11e7-5c8e-a549-719c6af92e64
slug: keep-an-index-with-enumerate
title: Keep an index with enumerate
summary: A numbered ticket roll gives each person in the queue a number as they arrive.
extractiveSummary: A numbered ticket roll gives each person in the queue a number as they arrive.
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
  - programming-in-python/records-in-a-collection/read-a-list-of-records
  - programming-in-python/repeated-work/read-a-for-loop
  - programming-in-python/records-in-a-collection/unpack-a-pair
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/records-in-a-collection/sort-numbers-and-strings
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Keep an index with enumerate

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Records in a collection on [Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/keep-an-index-with-enumerate/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/keep-an-index-with-enumerate.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A numbered ticket roll gives each person in the queue a number as they arrive.

## Core Rule

`enumerate(seq)` gives the tuples (0, first item), (1, second item) and on; `enumerate(seq, start=k)` starts the count at k.

## Key Steps

1. Write the loop as `for i, item in enumerate(seq):`.
2. Add `start=1` inside the call, a keyword argument that sets the first count, when the numbers are for people to read.
3. Use `i` for the count and `item` for the value inside the loop body.

## Watch Out

When `start` is left out, the first count is 0: a list numbered for people then begins at 0.

The count comes first and the item second: `for name, i in enumerate(crops):` puts the numbers in `name`.

## Connections

- **Interactive lesson:** [Keep an index with enumerate on Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/keep-an-index-with-enumerate/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/keep-an-index-with-enumerate.md)
- **Previous in unit:** [Read a list of records](./read-a-list-of-records.md)
- **Next in unit:** [Sort numbers and strings](./sort-numbers-and-strings.md)
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — A for loop that gives its name each item of a sequence in turn
- **Builds on:** [Unpack a pair](../../programming-in-python/records-in-a-collection/unpack-a-pair.md) — Unpacking a pair into two names
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — A list's indexes, counted from 0
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
