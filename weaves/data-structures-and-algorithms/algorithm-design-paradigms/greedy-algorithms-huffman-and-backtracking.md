---
id: 4d071eae-35f3-5c28-a9a2-ad82e7c6fc3d
slug: greedy-algorithms-huffman-and-backtracking
title: Greedy choice, Huffman and backtracking
summary: A greedy algorithm builds a solution step by step by always picking the locally best option without
  revisiting earlier choices, working only when both optimal substructure and the greedy-choice property
  hold (as in...
extractiveSummary: A greedy algorithm builds a solution step by step by always picking the locally best
  option without revisiting earlier choices, working only when both optimal substructure and the greedy-choice
  property hold (as in...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - algorithm-design-paradigms
tags:
- algorithm-design-paradigms
- computing
- data-structures-and-algorithms
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries
  - data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Greedy choice, Huffman and backtracking

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Algorithm design paradigms on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A greedy algorithm builds a solution step by step by always picking the locally best option without revisiting earlier choices, working only when both optimal substructure and the greedy-choice property hold (as in earliest-finish interval scheduling and Huffman coding). When a greedy rule does not preserve optimality, other methods such as dynamic programming or backtracking apply; backtracking searches candidate combinations systematically via choose, explore, and unchoose while pruning infeasible branches early.

## Core Rule

Prove that greedy choices preserve optimality (often via an exchange argument) before relying on a greedy algorithm. If that property fails, choose a suitable alternative such as dynamic programming or backtracking; when using backtracking, apply choose, explore, and unchoose while pruning infeasible branches early.

## Key Steps

1. For greedy scheduling, sort intervals by finish time in O(n log n) and accept each interval whose `start >= last_finish`.
2. For Huffman coding, push symbol weights into a min-heap (`heapq`) and repeatedly merge the two smallest nodes, adding each merged sum to the total encoded bit cost.
3. Test any new greedy heuristic on small adversarial inputs before trusting it (for example, with coin denominations `[1, 3, 4]` and target `6`, the greedy largest-coin rule picks 3 coins `4 + 1 + 1`, whereas the optimal solution uses 2 coins `3 + 3`).
4. For backtracking, prune infeasible partial states first when the problem has constraints, handle the base case by recording a copy (`list(path)`), and explore branches by recursing on skip options or by appending a choice, recursing, and popping it afterward (the subset example below has no infeasible branches and recurses on the skip branch before appending).

## Watch Out

Two common mistakes break greedy and backtracking solutions: sorting intervals by start time or shortest duration instead of earliest finish time fails counterexamples (for instance, a short interval spanning the boundary between two longer ones), and appending `path` directly (`out.append(path)`) instead of a copy (`list(path)`) fills `out` with aliases to the same mutated list, ending as all empty lists.

## Diagrams

![Top-down Huffman binary tree diagram with binary bit-labeled edges leading from the root to symbol leaves placed at shallower depths for higher-frequency symbols and deeper depths for rarer symbols.](./assets/diagrams/greedy-algorithms-huffman-and-backtracking-picture-1.svg)

## Connections

- **Interactive lesson:** [Greedy choice, Huffman and backtracking on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking.md)
- **Next in unit:** [Dynamic programming: memo and tables](./dynamic-programming-memoization-and-tabulation.md)
- **Builds on:** [Binary heaps, priority queues and tries](../../data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md) — Uses a min-heap to repeatedly extract and merge the two smallest symbol weights in Huffman coding.
- **Builds on:** [Merge sort, quicksort and lower bounds](../../data-structures-and-algorithms/hashing-and-sorting/merge-sort-quicksort-and-sorting-bounds.md) — Sorts intervals in O(n log n) time before applying the earliest-finish greedy scan.
- **Comes back in:** [Dynamic programming: memo and tables](../../data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation.md) — Solves the non-canonical coin-change instance where the greedy choice failed by caching overlapping subproblems.
