---
id: 44fde232-73bb-566e-adbe-6b8c9b35d5d1
slug: counting-radix-sort-and-quickselect
title: Counting sort, radix sort, quickselect
summary: 'Non-comparison sorts break the Omega(n log n) barrier by exploiting integer structure rather
  than pairwise comparisons: counting sort places keys in `[0, k)` directly into frequency buckets in
  O(n + k) time, and...'
extractiveSummary: 'Non-comparison sorts break the Omega(n log n) barrier by exploiting integer structure
  rather than pairwise comparisons: counting sort places keys in `[0, k)` directly into frequency buckets
  in O(n + k) time, and...'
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
  - data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds
  - data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Counting sort, radix sort, quickselect

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Hashing and sorting on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Non-comparison sorts break the Omega(n log n) barrier by exploiting integer structure rather than pairwise comparisons: counting sort places keys in `[0, k)` directly into frequency buckets in O(n + k) time, and least-significant-digit (LSD) radix sort chains d stable counting passes in O(d(n + b)) time. Quickselect finds the k-th smallest element in O(n) expected time by recursing on only one partition side.

## Core Rule

Use counting sort in O(n + k) time when integer keys span a small range k, LSD radix sort in O(d(n + b)) time with a stable per-digit subroutine when keys have d base-b digits, and Quickselect in O(n) expected time when only the k-th order statistic is needed.

## Key Steps

1. For stable counting sort, count frequencies, compute prefix sums over the count array, and iterate `reversed(nums)` to write items into `out`.
2. For LSD radix sort on non-negative integers, call stable counting sort for `exp = 1, 10, 100, ...` (or base `b = 256` bytes) until `max_val // exp == 0`.
3. For Quickselect on 0-based rank k, choose a uniformly random pivot (such as `random.choice(nums)`) for O(n) expected time on any input; deterministic median-of-three avoids sorted-input blowup but can still take Theta(n^2) on adversarial inputs without an input-distribution assumption.
4. Next, partition into `less`, `equal`, and `greater`: recurse on `less` if `k < len(less)`, return `pivot` if `k < len(less) + len(equal)`, else recurse on `greater` with `k - len(less) - len(equal)`.

## Watch Out

Using an unstable subroutine inside LSD radix sort destroys earlier digit orderings and produces wrong output. Also watch key range k in counting sort: sorting five 32-bit integers with raw counting sort allocates a 4-billion-entry count table in O(k) space; switch to radix sort (base 256 or 1024) or a comparison sort when k >> n.

## Diagrams

![Top-down pipeline diagram showing an integer list passing through three successive digit-sorting stages from ones to tens to hundreds.](./assets/diagrams/counting-radix-sort-and-quickselect-picture-1.svg)

## Connections

- **Interactive lesson:** [Counting sort, radix sort, quickselect on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect.md)
- **Previous in unit:** [Merge sort, quicksort and lower bounds](./merge-sort-quicksort-and-sorting-bounds.md)
- **Builds on:** [Merge sort, quicksort and lower bounds](../../data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds.md) — Reuses quicksort's pivot partitioning in Quickselect and contrasts non-comparison sorting with the Omega(n log n) comparison bound.
- **Builds on:** [Stacks, queues and sliding windows](../../data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md) — Uses prefix sums over frequency buckets to place items stably into their sorted output indices in counting sort.
