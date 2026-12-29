---
id: cb78668f-bdf3-504e-896a-70656707bd30
slug: convert-a-column-deliberately
title: Convert a column deliberately
summary: A cashier reading prices off a list adds the amounts, not the written words.
extractiveSummary: A cashier reading prices off a list adds the amounts, not the written words.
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
  - programming-in-python/files-and-tables/read-csv-rows
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/files-and-tables/write-a-summary-csv
  - programming-in-python/errors-and-tests/catch-a-specific-exception
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Convert a column deliberately

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Files and tables on [Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/convert-a-column-deliberately/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/convert-a-column-deliberately.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cashier reading prices off a list adds the amounts, not the written words.

## Core Rule

A CSV field is a string until it is converted. Convert a number column with `int()` or `float()` once, right after the row is read; a field that is not such a number raises a ValueError.

## Key Steps

1. Decide what each column holds: text, whole numbers or numbers with a decimal point.
2. Right after the row is read, convert each number column into a name of its own, such as `packets = int(row[1])`: the course's practice, with int doing the conversion.
3. Use that name, never `row[1]`, in every calculation after it.
4. If the program stops with a ValueError, the conversion refused the field it was given, such as a word in a number column. To see that field, add a line that prints it before the conversion and run the file again.

## Watch Out

Adding `row[1]` without converting it joins text: the total of `'3'` and `'12'` would read `'312'` if it started from an empty string. Starting from 0 stops with a TypeError instead, since `+` cannot add a string to a number.

`int("2.5")` raises a ValueError. A column with decimal points needs `float()`.

## Diagrams

![A table of three text fields. The field 3 gives 3 with int and 3.0 with float. The field 2.5 raises ValueError with int and gives 2.5 with float. The field seven raises ValueError with both. The 2.5 row is marked.](./assets/diagrams/convert-a-column-deliberately-picture-1.svg)

## Connections

- **Interactive lesson:** [Convert a column deliberately on Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/convert-a-column-deliberately/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/convert-a-column-deliberately.md)
- **Previous in unit:** [Read CSV rows](./read-csv-rows.md)
- **Next in unit:** [Write a summary CSV](./write-a-summary-csv.md)
- **Builds on:** [Read CSV rows](../../programming-in-python/files-and-tables/read-csv-rows.md) — Every field a CSV reader gives is a string
- **Comes back in:** [Catch a specific exception](../../programming-in-python/errors-and-tests/catch-a-specific-exception.md) — int() raising a ValueError on text that is not a whole number
