---
id: cad48f1d-c96a-5a9a-8154-5019f76a580e
slug: binary-search-and-invariants
title: Binary search and loop invariants
summary: Binary search finds a target or boundary in a sorted or monotonic domain by testing the midpoint
  and discarding half of the remaining candidates on every step, finishing in O(log n) time and O(1) space.
extractiveSummary: Binary search finds a target or boundary in a sorted or monotonic domain by testing
  the midpoint and discarding half of the remaining candidates on every step, finishing in O(log n) time
  and O(1) space.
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
  - data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor
  - data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds
  - data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Binary search and loop invariants

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Hashing and sorting on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Binary search finds a target or boundary in a sorted or monotonic domain by testing the midpoint and discarding half of the remaining candidates on every step, finishing in O(log n) time and O(1) space. Defining a loop invariant over the active bounds specifies how the endpoints update on each comparison and applies identically to binary search on the answer.

## Core Rule

Maintain a half-open search range `[lo, hi)` of initial width `N = hi - lo` where every index below `lo` is False and every index at or above `hi` is True, updating `lo = mid + 1` on False and `hi = mid` on True until `lo == hi`. Each update leaves at most `floor(N_current / 2)` indices, so the worst case uses `ceil(log2(N + 1))` predicate checks (O(log(N + 1))).

## Key Steps

1. Verify that the array is sorted or that the feasibility test `ok(mid)` is monotonic (all False followed by all True).
2. Set `lo` to the lowest possible index or answer and `hi` to one past the highest index (or the maximum feasible answer).
3. Loop `while lo < hi:` and compute `mid = lo + (hi - lo) // 2` (which rounds down, guaranteeing `lo <= mid < hi`).
4. If `mid` fails the condition, set `lo = mid + 1`; otherwise keep `mid` as a valid boundary by setting `hi = mid`. When the loop ends, `lo` is the first valid position, or the initial upper bound (`len(nums)` on an array) if no element qualifies.

## Watch Out

Two classic boundary bugs break binary search in different ways: setting `lo = mid` when `mid` rounds down causes an infinite loop (`lo = 4, hi = 5` computes `mid = 4` forever), whereas setting `hi = len(nums) - 1` in `lower_bound` still terminates but returns the wrong index (`len(nums) - 1` instead of `len(nums)`) when the target is larger than every element. Always verify both that each branch strictly shrinks `hi - lo` and that the initial range includes every valid return value.

## Diagrams

![Top-down binary decision diagram showing a half-open index interval splitting at its midpoint into a lower range on True or an upper range on False at each step.](./assets/diagrams/binary-search-and-invariants-picture-1.svg)

## Connections

- **Interactive lesson:** [Binary search and loop invariants on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants.md)
- **Previous in unit:** [Hash tables, collisions and load factor](./hash-tables-collisions-and-load-factor.md)
- **Next in unit:** [Merge sort, quicksort and lower bounds](./merge-sort-quicksort-and-sorting-bounds.md)
- **Builds on:** [Big-O time and space complexity](../../data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity.md) — Classifies interval-halving search as O(log n) time and O(1) auxiliary space.
- **Comes back in:** [Binary trees, traversals and BSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md) — Extends midpoint halving on sorted arrays into dynamic subtree elimination along BST root-to-leaf paths.
