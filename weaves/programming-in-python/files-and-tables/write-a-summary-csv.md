---
id: df24306c-5b43-5af6-a7e7-618613e47b28
slug: write-a-summary-csv
title: Write a summary CSV
summary: 'At the end of the season the long seed list becomes a short one: each variety once, with its
  total.'
extractiveSummary: 'At the end of the season the long seed list becomes a short one: each variety once,
  with its total.'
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
  - programming-in-python/files-and-tables/convert-a-column-deliberately
  - programming-in-python/files-and-tables/read-csv-rows
  - programming-in-python/lists-and-dictionaries/count-repeated-labels
  - programming-in-python/files-and-tables/open-and-close-a-text-file
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Write a summary CSV

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Files and tables on [Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/write-a-summary-csv/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/write-a-summary-csv.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

At the end of the season the long seed list becomes a short one: each variety once, with its total.

## Core Rule

`csv.writer(f)` on a file opened with `newline=""` writes each list passed to `writerow` as one row, a line unless a field holds a line break; numbers become text, a field holding a comma is quoted, and each row ends with `\r\n` by default.

## Key Steps

1. Work out the summary first, such as a dictionary of totals.
2. Open the output file with `"w"`, `encoding="utf-8"` and `newline=""`, in a with block.
3. Make the writer with `csv.writer(f)` and write the header row.
4. Write one row a key, as a list of the key and its total.
5. Read the file back with `csv.reader` and check its rows.

## Watch Out

Opening the output file without `newline=""` can put an extra `\r` into each line on some systems.

A row is any iterable of strings or numbers, and a string is an iterable of its characters, so `writer.writerow("kale,7")` writes each character as a field of its own. Pass a list.

## Connections

- **Interactive lesson:** [Write a summary CSV on Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/write-a-summary-csv/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/write-a-summary-csv.md)
- **Previous in unit:** [Convert a column deliberately](./convert-a-column-deliberately.md)
- **Builds on:** [Read CSV rows](../../programming-in-python/files-and-tables/read-csv-rows.md) — Reading the written rows back with csv.reader
- **Builds on:** [Count repeated labels](../../programming-in-python/lists-and-dictionaries/count-repeated-labels.md) — Building a dictionary of totals for the summary
- **Builds on:** [Open and close a text file](../../programming-in-python/files-and-tables/open-and-close-a-text-file.md) — Opening the output file with "w" inside a with block
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
