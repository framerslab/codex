---
id: dbf9b63e-0194-58cd-92ab-51b077e7c2a9
slug: trace-a-sort-on-repeated-keys
title: Trace a sort on repeated keys
summary: Sorting a hand of cards by picking out the smallest, then the smallest of the rest, and so on,
  shows the idea of this lesson.
extractiveSummary: Sorting a hand of cards by picking out the smallest, then the smallest of the rest,
  and so on, shows the idea of this lesson.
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
  - computer-science-foundations/search-sort-and-cost/insert-one-card-into-sorted-order
  - computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Trace a sort on repeated keys

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Search, sort and cost on [Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Sorting a hand of cards by picking out the smallest, then the smallest of the rest, and so on, shows the idea of this lesson.

## Core Rule

Selection sort moves the smallest unsorted card to the sorted row, pass after pass, until no unsorted card is left, and finding the smallest of n unsorted cards takes n - 1 comparisons. With this lesson's rules, a card replaces the smallest so far only if its key is smaller, and the cards left unsorted keep their order; then the leftmost of equal smallest cards moves first, and equal keys keep their order.

## Key Steps

1. Write the unsorted row with each card told apart, and an empty sorted row.
2. Mark the first unsorted card as the smallest so far.
3. Compare the marked card with each later unsorted card in turn, counting each comparison. When a card's key is smaller than the marked card's key, move the mark to that card, and compare the cards after it with the newly marked card.
4. Move the marked card to the end of the sorted row, and close up the unsorted row without changing its order.
5. Repeat until no unsorted card is left, then add up the comparisons.

## Watch Out

One word changes the order of equal keys. If the mark switched to a card that is smaller or equal, pass 3 would move the blue 4 first, and the sorted row would end blue 4, red 4. Both rows are sorted by key, but only one keeps the start order of the fours. Write the test you mean.

A second slip is comparing against cards already sorted. Each pass compares only unsorted cards, which is why the count falls by one each pass.

## Diagrams

![A table of the four passes of selection sort on the row red 4, 2, blue 4, 1. Pass 1 moves the 1 after 3 comparisons. Pass 2 moves the 2 after 2 comparisons. Pass 3 moves the red 4 after 1 comparison. Pass 4 moves the blue 4 with no comparison. The row for pass 3 is marked.](./assets/diagrams/trace-a-sort-on-repeated-keys-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a sort on repeated keys on Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys.md)
- **Previous in unit:** [Insert one card into sorted order](./insert-one-card-into-sorted-order.md)
- **Next in unit:** [Compare work as the collection doubles](./compare-work-as-the-collection-doubles.md)
- **Builds on:** [Explain when a repetition ends](../../computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends.md) — Checking the stopping condition of successive passes
