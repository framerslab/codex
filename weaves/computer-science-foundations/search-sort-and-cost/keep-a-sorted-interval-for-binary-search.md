---
id: 19c3953d-5306-562a-ae52-c12d6f470b3d
slug: keep-a-sorted-interval-for-binary-search
title: Keep a sorted interval for binary search
summary: Someone thinks of a whole number from a known range and answers each guess with higher, lower
  or correct.
extractiveSummary: Someone thinks of a whole number from a known range and answers each guess with higher,
  lower or correct.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - search-sort-and-cost
tags:
- computer-science-foundations
- computing
- distilled-summary
- quarry-school
- search-sort-and-cost
relationships:
  prerequisites: &id001
  - computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order
  - computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Keep a sorted interval for binary search

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Search, sort and cost on [Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Someone thinks of a whole number from a known range and answers each guess with higher, lower or correct. A guess in the middle of the numbers still possible either ends the game or rules out about half of them.

## Core Rule

Binary search works only on a sorted row. Each check compares the target with the middle card of the interval: a match ends the search, and otherwise the interval keeps only the half that can still hold the target. When the interval is empty, the target is not in the row.

## Key Steps

1. Check that the row is sorted, smallest first. If it is not, binary search cannot be used.
2. This lesson numbers positions from 1: write low = 1 and high = the number of cards, so the interval starts as the whole sorted row.
3. If low is greater than high, the interval is empty: announce not found and stop.
4. Work out middle = (low + high) / 2, rounded down: (1 + 2) / 2 is 1.5, which rounds down to 1. Read the card at that position. The search starts at the middle of the interval.
5. Compare the target with that card and count 1 check: on a match, announce found at position middle and stop. For a smaller target write high = middle - 1, for a larger target write low = middle + 1, and go back to the third step.

## Watch Out

Binary search on a row that is not sorted can miss a target that is there. In the row `9 2 7 4 5`, a search for 4 reads the middle card 7, keeps positions 1 to 2 because 4 is smaller, reads the 9, and ends with not found, though the 4 sits at position 4.

## Diagrams

![A table of a binary search for 23 in the sorted row 2 5 8 12 16 23 38 41 56 72 81 85 90 94 99. Check 1 reads 41, the middle card of positions 1 to 15. Check 2 reads 12, the middle card of positions 1 to 7. Check 3 reads 23, the target, the middle card of positions 5 to 7. The last row is marked.](./assets/diagrams/keep-a-sorted-interval-for-binary-search-picture-1.svg)

## Connections

- **Interactive lesson:** [Keep a sorted interval for binary search on Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search.md)
- **Previous in unit:** [Count comparisons in a linear search](./count-comparisons-in-a-linear-search.md)
- **Next in unit:** [Insert one card into sorted order](./insert-one-card-into-sorted-order.md)
- **Comes back in:** [Compare work as the collection doubles](../../computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles.md) — Using the interval-halving comparison count at a doubled input size
