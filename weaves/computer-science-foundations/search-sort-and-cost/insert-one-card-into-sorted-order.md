---
id: 13ec6333-53c0-5497-af39-6a78a08570a3
slug: insert-one-card-into-sorted-order
title: Insert one card into sorted order
summary: A library buys one new book.
extractiveSummary: A library buys one new book.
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
  - computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Insert one card into sorted order

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Search, sort and cost on [Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A library buys one new book. Nobody re-sorts the whole shelf: the new book goes into its place, and every other book stays in its order.

## Core Rule

With this lesson's steps, a new card goes into a sorted row like this: compare it with the cards from the right-hand end and place it directly to the right of the first card that is not larger, or first in the row when every card is larger. The row stays sorted. Insertion sort, as the Field Guide describes it, inserts each card in turn into the sorted row so far.

## Key Steps

1. Write the sorted row and the new card.
2. Compare the new card with the last card, and count 1.
3. If the card compared is not larger, place the new card directly to its right: the insertion is done.
4. If no card is left to its left, place the new card first: the insertion is done. Otherwise compare with the next card to the left, count 1 and go back to the third step.
5. When the insertion is done, check that the new row is sorted and holds every card once.

## Watch Out

The case with no stopping card needs its own step. Inserting 2 into `4 9 13` passes 13, 9 and 4, all larger, and reaches the left-hand end with no card that is not larger. The step for that case places the new card first, giving `2 4 9 13`.

A second slip is placing the new card to the left of the stopping card. Inserting 12 next to 11 that way gives `3 8 12 11 15 20`, which is not sorted. The new card goes to the right of the first card that is not larger.

## Diagrams

![A table of three comparisons that insert 12 into the sorted row 3 8 11 15 20. The 20 is larger than 12, and so is the 15. The 11 is not larger, so the comparisons stop there and 12 goes directly to the right of 11. The last row is marked.](./assets/diagrams/insert-one-card-into-sorted-order-picture-1.svg)

## Connections

- **Interactive lesson:** [Insert one card into sorted order on Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order.md)
- **Previous in unit:** [Keep a sorted interval for binary search](./keep-a-sorted-interval-for-binary-search.md)
- **Next in unit:** [Trace a sort on repeated keys](./trace-a-sort-on-repeated-keys.md)
