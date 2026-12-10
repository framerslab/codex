---
id: f741bba8-1396-5f3f-890b-90baea92edd4
slug: locate-a-file-relative-to-the-working-directory
title: Locate a file relative to the working directory
summary: Directions that say "second door on the left" work only from the hall where they start.
extractiveSummary: Directions that say "second door on the left" work only from the hall where they start.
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
  prerequisites: &id001 []
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/files-and-tables/open-and-close-a-text-file
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Locate a file relative to the working directory

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Files and tables on [Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/locate-a-file-relative-to-the-working-directory/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/locate-a-file-relative-to-the-working-directory.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Directions that say "second door on the left" work only from the hall where they start.

## Core Rule

A relative path is looked up from the working directory, the folder the program runs in. `Path("data") / "seeds.txt"` joins two parts; `.name`, `.suffix` and `.parent` give its last part, its suffix and its parent folder; `.exists()` says whether anything is there.

## Key Steps

1. Note the folder the program runs in: that is where a relative path starts.
2. Build the path from its parts with `Path` and `/`.
3. Print the path to see what the program will look for, or its `.name` and `.parent` to see its parts.
4. Check `.exists()` before relying on the file, and make a missing folder with `.mkdir()`.

## Watch Out

Running a script from another folder changes where its relative paths point. A program that finds its file from one folder can stop with a FileNotFoundError from another.

Running the folder-making program a second time stops at `.mkdir()` with a FileExistsError, because the folder is already there.

## Connections

- **Interactive lesson:** [Locate a file relative to the working directory on Quarry School](https://quarry.school/courses/programming-in-python/files-and-tables/locate-a-file-relative-to-the-working-directory/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/files-and-tables/locate-a-file-relative-to-the-working-directory.md)
- **Next in unit:** [Open and close a text file](./open-and-close-a-text-file.md)
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
