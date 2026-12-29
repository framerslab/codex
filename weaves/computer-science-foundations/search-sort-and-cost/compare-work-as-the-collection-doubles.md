---
id: 20faf033-06c5-5b3e-9510-db4b3142f4d3
slug: compare-work-as-the-collection-doubles
title: Compare work as the collection doubles
summary: An algorithm's **efficiency** estimates the work it does, and it is stated in terms of the size
  of the input.
extractiveSummary: An algorithm's **efficiency** estimates the work it does, and it is stated in terms
  of the size of the input.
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
  - computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys
  - computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search
  - computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search
  requires: *id001
  references: []
  seeAlso:
  - discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Compare work as the collection doubles

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Search, sort and cost on [Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An algorithm's **efficiency** estimates the work it does, and it is stated in terms of the size of the input. One informal measure counts how many times a step runs. In this unit the size is the number of cards and the step counted is a comparison, in the **worst case**: the input that makes a procedure work hardest, as the Field Guide's searches count their most checks.

## Core Rule

To compare the efficiency of two procedures, count a step, such as a comparison, as a function of the input size. When a row doubles, a linear search's worst case doubles, a binary search's grows by one check, and, from 4 cards on, selection sort's count grows a little more than four times.

## Key Steps

1. Choose the measure of size, such as the number of cards, and the step to count, such as a comparison.
2. Write the worst-case count for one size.
3. Double the size and write the worst-case count again.
4. Compare the new count with the old one to see how the count grows.
5. Compare the growth of the procedures, not their counts on one small input.

## Watch Out

Comparing one small input hides the difference. On 3 cards the two searches make at most 3 and at most 2 comparisons, but on 63 cards they make at most 63 and at most 6. Compare how the counts grow.

A best case can also mislead. A linear search whose target sits on the first card makes one comparison at any size; the worst case, a target absent from the row or first found on the last card, shows the cost of a big row.

## Diagrams

![A table of the worst-case comparisons of linear and binary search. A sorted row of 15 cards needs at most 15 comparisons for linear search and 4 for binary search. A row of 31 cards needs at most 31 and 5. A row of 63 cards needs at most 63 and 6. The row for 63 cards is marked.](./assets/diagrams/compare-work-as-the-collection-doubles-picture-1.svg)

## Connections

- **Interactive lesson:** [Compare work as the collection doubles on Quarry School](https://quarry.school/courses/computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles.md)
- **Previous in unit:** [Trace a sort on repeated keys](./trace-a-sort-on-repeated-keys.md)
- **Builds on:** [Count comparisons in a linear search](../../computer-science-foundations/search-sort-and-cost/count-comparisons-in-a-linear-search.md) — Using the linear-search comparison count for each input size
- **Builds on:** [Keep a sorted interval for binary search](../../computer-science-foundations/search-sort-and-cost/keep-a-sorted-interval-for-binary-search.md) — Using the interval-halving comparison count at a doubled input size
- **Comes back in:** [Recurrences and asymptotic growth](../../discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth.md) — Formalizing algorithm scaling comparisons with Big-O, Big-Omega, Big-Theta, and the Master Theorem
