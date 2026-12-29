---
id: fffb3b45-e524-57fa-888f-c0276bbcdabb
slug: join-words-with-a-separator
title: Join words with a separator
summary: Beads on a cord have one knot between each pair, and none past the first or last bead.
extractiveSummary: Beads on a cord have one knot between each pair, and none past the first or last bead.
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
  - programming-in-python/text-work-in-small-steps/split-a-short-line
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-03'
---

# Join words with a separator

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Text work in small steps on [Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/join-words-with-a-separator/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/join-words-with-a-separator.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Beads on a cord have one knot between each pair, and none past the first or last bead.

## Core Rule

`sep.join(items)` returns one string of the items with `sep` between each pair and none at the ends; every item must be a string, or join raises a TypeError.

## Key Steps

1. Put the pieces in a list of strings, turning any number into text with `str()`.
2. Choose the separator and call `.join` on it, with the list in the parentheses.
3. Print the result to check where the separators fell.

## Watch Out

A number in the list stops join with a TypeError; `str()` turns it into text first.

Writing the separator as the argument, as in `crops.join(", ")`, does not work: join belongs to the separator string, and the list goes inside its parentheses.

## Diagrams

![A table of three separators used to join the list of kale and pea. A comma and a space gives kale, comma, space, pea. A dash gives kale-pea. The empty string gives kalepea, with nothing between. The first row is marked.](./assets/diagrams/join-words-with-a-separator-picture-1.svg)

## Connections

- **Interactive lesson:** [Join words with a separator on Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/join-words-with-a-separator/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/join-words-with-a-separator.md)
- **Previous in unit:** [Split a short line](./split-a-short-line.md)
- **Next in unit:** [Search and replace a fragment](./search-and-replace-a-fragment.md)
- **Builds on:** [Split a short line](../../programming-in-python/text-work-in-small-steps/split-a-short-line.md) — Splitting a line into pieces before joining them in a new form
