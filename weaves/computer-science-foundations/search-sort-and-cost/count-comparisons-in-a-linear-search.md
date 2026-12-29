---
id: e730d64e-359c-5cfc-b810-644331dda4cc
slug: count-comparisons-in-a-linear-search
title: Count comparisons in a linear search
summary: A box of ticket stubs sits in no particular order, and you need one particular stub.
extractiveSummary: A box of ticket stubs sits in no particular order, and you need one particular stub.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search
  - computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Count comparisons in a linear search

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Search, sort and cost on [Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A box of ticket stubs sits in no particular order, and you need one particular stub. With no order to use, the plan is to look at the stubs one after another until it turns up or no stub is left.

## Core Rule

A linear search checks the cards in order and stops at the first card that shows the target, or after the last card. It makes one comparison for each card it checks: one when the target is first, and as many as there are cards when its first match is the last card or it is not in the row.

## Key Steps

1. Write the row and the target.
2. Compare the target with the first card and count 1.
3. If the card does not match and a card is left after it, move to the next card, compare and add 1 to the count. Repeat until a card matches or no card is left.
4. Announce the result: the position of the first matching card, or not found after the last card.
5. Check the count: it equals the position of the matching card, or the number of cards when nothing matched.

## Watch Out

A linear search that stops early cannot say not found. If you check three cards of `7 3 9 4` for the target 4 and stop, the 4 on the last card is missed. A linear search says not found only after the last card.

When the target appears twice, the search stops at the first one. In the row `6 2 8 2 5`, a search for 2 stops at position 2 after two comparisons and never reaches the second 2.

## Diagrams

![A table of three linear searches of the row 7 3 9 4. The target 7 takes 1 comparison and is found at position 1. The target 9 takes 3 comparisons and is found at position 3. The target 5 takes 4 comparisons and is not found. The row for 5 is marked.](./assets/diagrams/count-comparisons-in-a-linear-search-picture-1.svg)

## Connections

- **Interactive lesson:** [Count comparisons in a linear search on Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search.md)
- **Next in unit:** [Keep a sorted interval for binary search](./keep-a-sorted-interval-for-binary-search.md)
- **Comes back in:** [Compare work as the collection doubles](../../computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles.md) — Using the linear-search comparison count for each input size
