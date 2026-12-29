---
id: 90f1bcb4-184a-52a2-b86d-f3f38302ab3c
slug: read-csv-rows
title: Read CSV rows
summary: A seed list on paper has a heading line and then one line a variety, each with its name and its
  count.
extractiveSummary: A seed list on paper has a heading line and then one line a variety, each with its
  name and its count.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - files-and-tables
tags:
- computing
- distilled-summary
- files-and-tables
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/files-and-tables/open-and-close-a-text-file
  - programming-in-python/text-work-in-small-steps/split-a-short-line
  - programming-in-python/repeated-work/read-a-for-loop
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/files-and-tables/convert-a-column-deliberately
  - programming-in-python/files-and-tables/write-a-summary-csv
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Read CSV rows

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Files and tables on [Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/read-csv-rows/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/read-csv-rows.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A seed list on paper has a heading line and then one line a variety, each with its name and its count.

## Core Rule

Open a CSV file with `newline=""` and pass it to `csv.reader`; each row is a list of strings, and `next(reader)` takes one row, such as the header. A quoted field keeps its comma.

## Key Steps

1. Write `import csv` at the top of the program; it makes the module available under the name `csv`, as in `csv.reader(f)`.
2. Open the file with `encoding="utf-8"` and `newline=""`, in a with block.
3. Make the reader with `csv.reader(f)`.
4. If the first line is a header, take it with `next(reader)`.
5. Loop over the reader and reach each field by its index.

## Watch Out

Forgetting to take the header makes the loop treat `variety` and `packets` as data. Take it with `next(reader)` first.

Cutting a line at every comma by hand breaks a quoted field such as `"basil, sweet"` in two. Let the reader split it.

## Diagrams

![A table of three lines of a CSV file and the two fields of the row csv.reader gives for each. The header line variety,packets gives the strings variety and packets. The line kale,3 gives the strings kale and 3. The line basil,12 gives the strings basil and 12. The kale row is marked.](./assets/diagrams/read-csv-rows-picture-1.svg)

## Connections

- **Interactive lesson:** [Read CSV rows on Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/read-csv-rows/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/read-csv-rows.md)
- **Previous in unit:** [Open and close a text file](./open-and-close-a-text-file.md)
- **Next in unit:** [Convert a column deliberately](./convert-a-column-deliberately.md)
- **Builds on:** [Open and close a text file](../../programming-in-python/files-and-tables/open-and-close-a-text-file.md) — Opening a file with an encoding inside a with block
- **Builds on:** [Split a short line](../../programming-in-python/text-work-in-small-steps/split-a-short-line.md) — Reading a field from a list by its zero-based index
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — Looping over the rows one at a time
- **Comes back in:** [Convert a column deliberately](../../programming-in-python/files-and-tables/convert-a-column-deliberately.md) — Every field a CSV reader gives is a string
- **Comes back in:** [Write a summary CSV](../../programming-in-python/files-and-tables/write-a-summary-csv.md) — Reading the written rows back with csv.reader
