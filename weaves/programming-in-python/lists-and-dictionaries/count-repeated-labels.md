---
id: 93b40c2f-953e-54d1-904a-30bb04cec53b
slug: count-repeated-labels
title: Count repeated labels
summary: A tally sheet for a vote has one line for each answer.
extractiveSummary: A tally sheet for a vote has one line for each answer.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - lists-and-dictionaries
tags:
- computing
- distilled-summary
- lists-and-dictionaries
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/lists-and-dictionaries/look-up-a-key
  - programming-in-python/repeated-work/keep-a-running-total
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster
  - programming-in-python/files-and-tables/write-a-summary-csv
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Count repeated labels

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Lists and dictionaries on [Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/count-repeated-labels/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/count-repeated-labels.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A tally sheet for a vote has one line for each answer. Each new ballot either adds a mark to a line already there or starts a new line.

## Core Rule

To count labels, start with an empty dictionary. For each label, add 1 to its value when it is already a key, and store it with 1 when it is not. After the loop, each key's value is the number of times that label appeared.

## Key Steps

1. Set `counts = {}` above the loop.
2. Loop over the labels with a for loop.
3. Inside the loop, test `if label in counts:`.
4. When it is true, write `counts[label] += 1`; otherwise write `counts[label] = 1`, which stores the new key.
5. After the loop, read a count with `counts[label]` or print the whole dictionary.

## Watch Out

Writing only `counts[vote] += 1` stops at the first vote with a KeyError, because the count is read before anything was stored for that key. The `else` branch stores the first 1.

Setting `counts = {}` inside the loop empties the tally on every pass, and only the last vote would be left. Put it above the loop.

## Diagrams

![A table of the first three passes of the vote count. The first vote, tea, is not a key, so tea is stored with 1. Milk is not a key either, so milk is stored with 1. The next tea is already a key, so its count becomes 2. The third row is marked.](./assets/diagrams/count-repeated-labels-picture-1.svg)

## Connections

- **Interactive lesson:** [Count repeated labels on Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/count-repeated-labels/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/count-repeated-labels.md)
- **Previous in unit:** [Look up a key](./look-up-a-key.md)
- **Next in unit:** [Choose a list or dictionary for a roster](./choose-a-list-or-dictionary-for-a-roster.md)
- **Builds on:** [Look up a key](../../programming-in-python/lists-and-dictionaries/look-up-a-key.md) — Using a dictionary entry for each label and updating its value
- **Builds on:** [Keep a running total](../../programming-in-python/repeated-work/keep-a-running-total.md) — Updating a running count once per item
- **Comes back in:** [Write a summary CSV](../../programming-in-python/files-and-tables/write-a-summary-csv.md) — Building a dictionary of totals for the summary
