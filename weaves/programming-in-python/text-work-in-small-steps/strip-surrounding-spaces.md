---
id: 50b45f7f-3259-5b8b-bfca-7000c487163b
slug: strip-surrounding-spaces
title: Strip surrounding spaces
summary: A tailor trims the loose thread at each end of a seam and leaves the stitches between alone.
extractiveSummary: A tailor trims the loose thread at each end of a seam and leaves the stitches between
  alone.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/text-work-in-small-steps/split-a-short-line
  - programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment
  - programming-in-python/text-work-in-small-steps/normalize-a-typed-category
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-03'
---

# Strip surrounding spaces

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Text work in small steps on [Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/strip-surrounding-spaces/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/strip-surrounding-spaces.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A tailor trims the loose thread at each end of a seam and leaves the stitches between alone.

## Core Rule

`s.strip()` returns a copy of `s` without the whitespace at its two ends; `s` itself is unchanged, so assign the result to keep it.

## Key Steps

1. Read the text, for example with `input()`.
2. Call `.strip()` on it and assign the result, such as `name = name.strip()`.
3. Print the result between markers, such as `"[" + name + "]"`, to see whether any space is left.

## Watch Out

In a program file, calling `name.strip()` on a line of its own changes nothing: it makes the trimmed copy and drops it, and `name` keeps its spaces.

`strip()` leaves the spaces between words: `' red kale '.strip()` is `'red kale'`, with both inner spaces.

## Diagrams

![A table of three typed values. Two spaces, kale, two spaces becomes kale. A space, red kale, a space becomes red kale, with the space between the words kept. kale with no spaces stays kale. The first row is marked.](./assets/diagrams/strip-surrounding-spaces-picture-1.svg)

## Connections

- **Interactive lesson:** [Strip surrounding spaces on Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/strip-surrounding-spaces/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/strip-surrounding-spaces.md)
- **Next in unit:** [Split a short line](./split-a-short-line.md)
- **Comes back in:** [Split a short line](../../programming-in-python/text-work-in-small-steps/split-a-short-line.md) — Stripping the spaces left around a piece
- **Comes back in:** [Search and replace a fragment](../../programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment.md) — Assigning the returned copy to keep the changed text
- **Comes back in:** [Normalize a typed category](../../programming-in-python/text-work-in-small-steps/normalize-a-typed-category.md) — Stripping the spaces at both ends of typed text
