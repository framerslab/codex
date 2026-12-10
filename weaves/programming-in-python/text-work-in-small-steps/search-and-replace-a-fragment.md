---
id: f0cd1f52-8bc2-51b7-a9b3-2555f03ac8a5
slug: search-and-replace-a-fragment
title: Search and replace a fragment
summary: Find-and-replace in a word processor turns every "bed" in a note into "row" at once.
extractiveSummary: Find-and-replace in a word processor turns every "bed" in a note into "row" at once.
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
  - programming-in-python/text-work-in-small-steps/join-words-with-a-separator
  - programming-in-python/text-work-in-small-steps/strip-surrounding-spaces
  - programming-in-python/quantities-and-text/index-and-slice-a-label
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/text-work-in-small-steps/normalize-a-typed-category
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-03'
---

# Search and replace a fragment

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Text work in small steps on [Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Find-and-replace in a word processor turns every "bed" in a note into "row" at once.

## Core Rule

`fragment in s` gives True or False; `s.find(fragment)` gives the index of the first match or -1; `s.replace(old, new)` returns a copy with every occurrence of `old` replaced, or with a count of 1 or more as a third argument, at most that many from the left.

## Key Steps

1. To ask whether a fragment is there, write `fragment in s`.
2. To ask where, call `s.find(fragment)` and read -1 as not found.
3. To change it, assign the copy: `s = s.replace(old, new)`.

## Watch Out

find gives 0 for a fragment at the very start, and 0 is a real index; only -1 means not found.

`note.replace("bed", "row")` on a line of its own changes nothing: assign the copy it returns.

## Connections

- **Interactive lesson:** [Search and replace a fragment on Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment.md)
- **Previous in unit:** [Join words with a separator](./join-words-with-a-separator.md)
- **Next in unit:** [Normalize a typed category](./normalize-a-typed-category.md)
- **Builds on:** [Strip surrounding spaces](../../programming-in-python/text-work-in-small-steps/strip-surrounding-spaces.md) — Assigning the returned copy to keep the changed text
- **Builds on:** [Index and slice a label](../../programming-in-python/quantities-and-text/index-and-slice-a-label.md) — Reading an index as a position in a string
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
