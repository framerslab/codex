---
id: 9c46cbb1-4ccb-5a2a-9449-548e2fa30027
slug: read-a-for-loop
title: Read a for loop
summary: A ticket checker at a gate takes the tickets of the people in line one at a time, from the front,
  and does the same check on each.
extractiveSummary: A ticket checker at a gate takes the tickets of the people in line one at a time, from
  the front, and does the same check on each.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - repeated-work
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- repeated-work
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/repeated-work/choose-the-bounds-of-range
  - programming-in-python/repeated-work/keep-a-running-total
  - programming-in-python/repeated-work/stop-a-search-at-a-match
  - programming-in-python/files-and-tables/open-and-close-a-text-file
  - programming-in-python/files-and-tables/read-csv-rows
  - programming-in-python/records-in-a-collection/read-a-list-of-records
  - programming-in-python/records-in-a-collection/keep-an-index-with-enumerate
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Read a for loop

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Repeated work on [Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/read-a-for-loop/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/read-a-for-loop.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A ticket checker at a gate takes the tickets of the people in line one at a time, from the front, and does the same check on each. When the line is empty, the checker stops.

## Core Rule

A for loop over a sequence runs its indented body once for each item, in order, unless a `break` ends it sooner. Before each pass, the name after `for` is given the next item. When the items run out, the program carries on with the first line after the body. An empty sequence gives no passes.

## Key Steps

1. Find the sequence after `in` and write its items in order. A string gives one item for each character.
2. Find the body: the lines indented under the `for` line.
3. For each item, write the loop name's value, then run the body's lines in order with that value.
4. After the last pass, move to the first line after the body. In this unit's programs that is the next line indented no further than the `for` line.
5. Count the passes: one for each item, unless a `break` ends the loop sooner. Check that the output holds what the body displays once for each pass.

## Watch Out

A line meant to run once can slip into the body. If `print("done")` were indented under the `for` line, it would run on every pass and the output would hold done three times. Check the indentation of each line below a `for` line.

The loop name keeps its last value after the loop ends. After the loop over `"MAP"`, `letter` still holds `P`. Use the loop name inside the body, where it holds the current item.

## Diagrams

![A table of the three passes of a for loop over the string MAP. On pass 1 the name letter holds M and the body displays M. On pass 2 it holds A and the body displays A. On pass 3 it holds P and the body displays P. These are the passes of the first worked example. The first row is marked.](./assets/diagrams/read-a-for-loop-picture-1.svg)

## Connections

- **Interactive lesson:** [Read a for loop on Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/read-a-for-loop/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/read-a-for-loop.md)
- **Next in unit:** [Choose the bounds of range](./choose-the-bounds-of-range.md)
- **Comes back in:** [Choose the bounds of range](../../programming-in-python/repeated-work/choose-the-bounds-of-range.md) — Supplying the for loop's sequence of items
- **Comes back in:** [Keep a running total](../../programming-in-python/repeated-work/keep-a-running-total.md) — Adding a value once for each item in a sequence
- **Comes back in:** [Stop a search at a match](../../programming-in-python/repeated-work/stop-a-search-at-a-match.md) — Tracing each item in order when a search finds no match
- **Comes back in:** [Open and close a text file](../../programming-in-python/files-and-tables/open-and-close-a-text-file.md) — Looping over a file one line at a time
- **Comes back in:** [Read CSV rows](../../programming-in-python/files-and-tables/read-csv-rows.md) — Looping over the rows one at a time
- **Comes back in:** [Read a list of records](../../programming-in-python/records-in-a-collection/read-a-list-of-records.md) — A for loop that takes the items of a sequence one at a time, in order
- **Comes back in:** [Keep an index with enumerate](../../programming-in-python/records-in-a-collection/keep-an-index-with-enumerate.md) — A for loop that gives its name each item of a sequence in turn
