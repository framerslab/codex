---
id: 96e1a1c5-a363-5c4d-bfd3-823595b98d2f
slug: recursion-and-amortized-analysis
title: Recursion trees and amortized analysis
summary: A recurrence expresses a recursive algorithm's cost in terms of smaller inputs, and a recursion
  tree visualizes total work by summing the cost of every depth level.
extractiveSummary: A recurrence expresses a recursive algorithm's cost in terms of smaller inputs, and
  a recursion tree visualizes total work by summing the cost of every depth level.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - complexity-and-linear-structures
tags:
- complexity-and-linear-structures
- computing
- data-structures-and-algorithms
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers
  - data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor
  - data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Recursion trees and amortized analysis

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Complexity and linear structures on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A recurrence expresses a recursive algorithm's cost in terms of smaller inputs, and a recursion tree visualizes total work by summing the cost of every depth level. Amortized analysis bounds the average cost per operation over any sequence of operations, proving that occasional expensive resizes yield O(1) average cost per append.

## Core Rule

Sum work level by level in a recursion tree to solve divide-and-conquer recurrences, and divide total sequence work by n in aggregate amortized analysis. Doubling a buffer when full keeps the geometric copy sum over n appends below 2n, yielding O(1) amortized append time; growing by a fixed constant yields O(n) amortized time.

## Key Steps

1. Write the recurrence T(n) = a * T(n / b) + f(n) and record the base case where recursion stops.
2. Compute the number of subproblems per level (a^k), the subproblem size (n / b^k), and the tree height log_b(n).
3. Sum level costs to see whether the root, all levels equally, or the leaf layer dominates total work, and remember call-stack space equals recursion depth.
4. For amortized bounds, total all work across a worst-case sequence of n operations (or charge each cheap operation extra credits to prepay future resizes) and divide by n.

## Watch Out

Amortized O(1) does not mean every single call finishes in O(1) worst-case time, nor does it assume random inputs. A single append that triggers resizing still takes O(n) time, and shrinking an array immediately at half capacity after doubling causes O(n) thrashing if you alternate append and pop; shrink only at quarter capacity instead.

## Diagrams

![Top-down binary recursion tree showing a root subproblem splitting into smaller child subproblems across successive levels.](./assets/diagrams/recursion-and-amortized-analysis-picture-1.svg)

## Connections

- **Interactive lesson:** [Recursion trees and amortized analysis on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md)
- **Previous in unit:** [Big-O time and space complexity](./big-o-time-and-space-complexity.md)
- **Next in unit:** [Arrays, linked lists and two pointers](./dynamic-arrays-linked-lists-and-two-pointers.md)
- **Builds on:** [Big-O time and space complexity](../../data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity.md) — Extends asymptotic growth bounds from simple loops to recursion trees and aggregate amortized sequences.
- **Comes back in:** [Arrays, linked lists and two pointers](../../data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md) — Applies amortized doubling analysis to explain why dynamic array end appends take O(1) amortized time.
- **Comes back in:** [Hash tables, collisions and load factor](../../data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor.md) — Uses doubling-and-rehashing amortized analysis to keep expected hash table inserts at O(1).
- **Comes back in:** [Merge sort, quicksort and lower bounds](../../data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds.md) — Applies the T(n) = 2T(n/2) + O(n) recursion tree to prove merge sort's Theta(n log n) running time.
