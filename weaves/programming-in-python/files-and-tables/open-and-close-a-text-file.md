---
id: 7841aca3-07b0-5f90-80be-396e5fd1d777
slug: open-and-close-a-text-file
title: Open and close a text file
summary: A notebook is opened, written in or read, and closed again before it goes back on the shelf.
extractiveSummary: A notebook is opened, written in or read, and closed again before it goes back on the
  shelf.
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
  - programming-in-python/files-and-tables/locate-a-file-relative-to-the-working-directory
  - programming-in-python/repeated-work/read-a-for-loop
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/files-and-tables/read-csv-rows
  - programming-in-python/files-and-tables/write-a-summary-csv
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Open and close a text file

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Files and tables on [Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/open-and-close-a-text-file/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/open-and-close-a-text-file.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A notebook is opened, written in or read, and closed again before it goes back on the shelf.

## Core Rule

`open(name, "w", encoding="utf-8")` erases the file, and its writes then fill it; `"a"` writes at its end and `"r"`, the default, reads it. A with block closes the file when it ends, and the closed file object cannot read or write again.

## Key Steps

1. Decide whether the program reads, replaces or adds to the file, and pick `"r"`, `"w"` or `"a"`.
2. Write `with open(name, mode, encoding="utf-8") as f:` and put every read or write of the file in the indented block.
3. End each written line with `\n`.
4. To read, open the file in a block of its own with `"r"`, the default, then read the whole file with `f.read()` or loop over `f` for one line at a time.
5. After the block ends, use the text you read: the closed file object can no longer read or write.

## Watch Out

Opening a file with `"w"` to add one line erases every line it held. Use `"a"` to add.

`f.write("kale")` adds no line break of its own: `f.write("kale")` then `f.write("basil")` put `kalebasil` on one line.

## Connections

- **Interactive lesson:** [Open and close a text file on Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/open-and-close-a-text-file/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/open-and-close-a-text-file.md)
- **Previous in unit:** [Locate a file relative to the working directory](./locate-a-file-relative-to-the-working-directory.md)
- **Next in unit:** [Read CSV rows](./read-csv-rows.md)
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — Looping over a file one line at a time
- **Comes back in:** [Read CSV rows](../../programming-in-python/files-and-tables/read-csv-rows.md) — Opening a file with an encoding inside a with block
- **Comes back in:** [Write a summary CSV](../../programming-in-python/files-and-tables/write-a-summary-csv.md) — Opening the output file with "w" inside a with block
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
