---
id: fbea8e9f-521d-5d2d-8cab-5d7bc496b458
slug: split-a-short-line
title: Split a short line
summary: A pencil mark at each comma of a note cuts it into the items it lists.
extractiveSummary: A pencil mark at each comma of a note cuts it into the items it lists.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - text-work-in-small-steps
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- text-work-in-small-steps
relationships:
  prerequisites: &id001
  - programming-in-python/quantities-and-text/index-and-slice-a-label
  - programming-in-python/text-work-in-small-steps/strip-surrounding-spaces
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/text-work-in-small-steps/join-words-with-a-separator
  - programming-in-python/files-and-tables/read-csv-rows
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-03'
---

# Split a short line

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Text work in small steps on [Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/split-a-short-line/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/split-a-short-line.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A pencil mark at each comma of a note cuts it into the items it lists.

## Core Rule

`s.split(sep)`, with a separator that is not empty, returns the list of the pieces of `s` between each `sep`; `s.split()` splits at runs of whitespace and returns no empty pieces. Index the list from 0 and count it with `len()`.

## Key Steps

1. Decide what separates the pieces: a mark such as a comma, or spaces.
2. Pass the mark as the argument, such as `.split(",")` for commas or `.split("/")` for slashes, or call `.split()` for spaces, and assign the list.
3. Print the list to check the pieces, then take each one by its index, `parts[0]` first.

## Watch Out

`'kale, 3'.split(",")` keeps the space after the comma: the second piece is `' 3'`. Strip a piece before using it, as in `parts[1].strip()`.

Asking for an index past the last piece, such as `parts[3]` of three pieces, stops the program with an IndexError.

## Diagrams

![A table of three lines split at commas. kale,3 gives the list of kale and 3. pea, with no comma, gives a list of one item, pea. A line that starts with a comma, then 3, gives an empty string and 3. That row is marked.](./assets/diagrams/split-a-short-line-picture-1.svg)

## Connections

- **Interactive lesson:** [Split a short line on Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/split-a-short-line/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/split-a-short-line.md)
- **Previous in unit:** [Strip surrounding spaces](./strip-surrounding-spaces.md)
- **Next in unit:** [Join words with a separator](./join-words-with-a-separator.md)
- **Builds on:** [Index and slice a label](../../programming-in-python/quantities-and-text/index-and-slice-a-label.md) — Picking one item by its index, counted from 0 as in a string
- **Builds on:** [Strip surrounding spaces](../../programming-in-python/text-work-in-small-steps/strip-surrounding-spaces.md) — Stripping the spaces left around a piece
- **Comes back in:** [Join words with a separator](../../programming-in-python/text-work-in-small-steps/join-words-with-a-separator.md) — Splitting a line into pieces before joining them in a new form
- **Comes back in:** [Read CSV rows](../../programming-in-python/files-and-tables/read-csv-rows.md) — Reading a field from a list by its zero-based index
