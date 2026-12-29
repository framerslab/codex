---
id: c64931df-96eb-58d3-bbfd-2838d9a5b042
slug: read-a-list-of-records
title: Read a list of records
summary: A seed tray holds a row of packets, each with its own name and count.
extractiveSummary: A seed tray holds a row of packets, each with its own name and count.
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
  - programming-in-python/records-in-a-collection/unpack-a-pair
  - programming-in-python/repeated-work/read-a-for-loop
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/records-in-a-collection/keep-an-index-with-enumerate
  - programming-in-python/records-in-a-collection/sort-numbers-and-strings
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Read a list of records

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Records in a collection on [Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/read-a-list-of-records/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/read-a-list-of-records.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A seed tray holds a row of packets, each with its own name and count.

## Core Rule

In `for a, b in records:`, each record is unpacked into a and b in turn; `records[i][j]` is field j of record i, both counted from 0.

## Key Steps

1. Write each record as a tuple with its fields in the same order, and put the records in a list.
2. Loop with one name for each field: `for name, packets in seeds:`.
3. To reach one field outside the loop, index the record first and the field second: `seeds[1][0]`.

## Watch Out

The two indexes go list first, then tuple: `seeds[0][1]` is the first record's count, 3, while `seeds[1][0]` is the second record's name.

A loop with one name, `for seed in seeds:`, gives the whole tuple each pass; unpack it, or index it, to reach a field.

## Diagrams

![A table of three expressions on the list seeds of kale 3, pea 12 and leek 5. seeds index 1 is the tuple pea, 12. seeds index 1, index 0 is the string pea. seeds index 1, index 1 is 12. The second row is marked.](./assets/diagrams/read-a-list-of-records-picture-1.svg)

## Connections

- **Interactive lesson:** [Read a list of records on Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/read-a-list-of-records/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/read-a-list-of-records.md)
- **Previous in unit:** [Unpack a pair](./unpack-a-pair.md)
- **Next in unit:** [Keep an index with enumerate](./keep-an-index-with-enumerate.md)
- **Builds on:** [Unpack a pair](../../programming-in-python/records-in-a-collection/unpack-a-pair.md) — Unpacking a tuple into one name per item
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — A for loop that takes the items of a sequence one at a time, in order
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — Reading a list item by its index, counted from 0
- **Comes back in:** [Sort numbers and strings](../../programming-in-python/records-in-a-collection/sort-numbers-and-strings.md) — A list of records, one tuple per record
