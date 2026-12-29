---
id: 7213c121-7994-5c05-930a-71ea69d8265c
slug: merge-sort-quicksort-and-sorting-bounds
title: Merge sort, quicksort and lower bounds
summary: Comparison-based sorting orders items using pairwise comparisons alone.
extractiveSummary: Comparison-based sorting orders items using pairwise comparisons alone.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - hashing-and-sorting
tags:
- computing
- data-structures-and-algorithms
- distilled-summary
- hashing-and-sorting
- quarry-school
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants
  - data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect
  - data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Merge sort, quicksort and lower bounds

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Hashing and sorting on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Comparison-based sorting orders items using pairwise comparisons alone. Insertion sort runs in O(n^2) worst case (O(n) on nearly sorted data), merge sort runs in stable O(n log n) worst-case time using O(n) extra space, textbook quicksort partitions in place in O(n log n) expected time (the worked Python example below uses an out-of-place three-list partition for clarity), and heapsort runs in O(n log n) worst-case time in O(1) space. Every comparison sort requires Omega(n log n) worst-case comparisons.

## Core Rule

Any comparison-based sorting algorithm requires Omega(n log n) comparisons in the worst case. Choose merge sort when guaranteed O(n log n) time and stability matter, quicksort with randomized or balanced pivots for fast average-case partitioning, insertion sort for tiny or nearly sorted runs, and heapsort for guaranteed O(n log n) in O(1) extra space.

## Key Steps

1. For merge sort, recursively sort `nums[:mid]` and `nums[mid:]`, then merge with two indices using `left[i] <= right[j]` to preserve stability.
2. For quicksort, pick a middle, median-of-three, or random pivot and use 3-way partitioning (`less`, `equal`, `greater`) so duplicate keys do not trigger O(n^2) splits.
3. Evaluate stability whenever you sort records by a secondary key and then a primary key (for example, sort by name, then stably by department).
4. Use the decision-tree bound `ceil(log2(n!))` to prove when a comparison-only algorithm cannot be asymptotically faster.

## Watch Out

Always picking the first or last element as quicksort's pivot causes O(n^2) time and O(n) stack depth on already-sorted or reverse-sorted arrays, which are common in real data. Using strict `<` instead of `<=` during merge sort's combine step silently destroys stability.

## Diagrams

![Line chart with item count n on the horizontal axis and work count on the vertical axis, comparing the Merge curve against the Insertion curve as Insertion starts lower and then climbs steeply above Merge.](./assets/diagrams/merge-sort-quicksort-and-sorting-bounds-picture-1.svg)

## Connections

- **Interactive lesson:** [Merge sort, quicksort and lower bounds on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds.md)
- **Previous in unit:** [Binary search and loop invariants](./binary-search-and-invariants.md)
- **Next in unit:** [Counting sort, radix sort, quickselect](./counting-radix-sort-and-quickselect.md)
- **Builds on:** [Recursion trees and amortized analysis](../../data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md) — Applies the T(n) = 2T(n/2) + O(n) recursion tree to prove merge sort's Theta(n log n) running time.
- **Comes back in:** [Counting sort, radix sort, quickselect](../../data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect.md) — Reuses quicksort's pivot partitioning in Quickselect and contrasts non-comparison sorting with the Omega(n log n) comparison bound.
- **Comes back in:** [Greedy choice, Huffman and backtracking](../../data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking.md) — Sorts intervals in O(n log n) time before applying the earliest-finish greedy scan.
