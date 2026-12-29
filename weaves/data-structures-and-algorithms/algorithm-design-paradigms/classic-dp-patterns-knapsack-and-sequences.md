---
id: c621cd2e-90ea-5689-9095-865e294cdcf8
slug: classic-dp-patterns-knapsack-and-sequences
title: Knapsack, LCS and P vs NP awareness
summary: 'Two-dimensional dynamic programming models choices across two indices: 0/1 Knapsack tracks `(item
  prefix i, remaining capacity w)` in O(n * W) time, while Longest Common Subsequence (LCS) and Edit Distance
  align...'
extractiveSummary: 'Two-dimensional dynamic programming models choices across two indices: 0/1 Knapsack
  tracks `(item prefix i, remaining capacity w)` in O(n * W) time, while Longest Common Subsequence (LCS)
  and Edit Distance align...'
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
  - data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation
  - data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Knapsack, LCS and P vs NP awareness

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Algorithm design paradigms on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two-dimensional dynamic programming models choices across two indices: 0/1 Knapsack tracks `(item prefix i, remaining capacity w)` in O(n * W) time, while Longest Common Subsequence (LCS) and Edit Distance align prefixes `(i, j)` of two strings in O(m * n) time. Understanding why O(n * W) is pseudo-polynomial introduces the boundary between P (polynomial-time solvable) and NP (polynomial-time verifiable) problems.

## Core Rule

For 0/1 Knapsack, set `dp[i][w] = max(dp[i - 1][w], v_i + dp[i - 1][w - w_i])` when `w >= w_i` and `dp[i][w] = dp[i - 1][w]` when `w < w_i` (iterating capacity downward in 1D); for LCS, set `dp[i][j] = 1 + dp[i - 1][j - 1]` on match or `max(dp[i - 1][j], dp[i][j - 1])` on mismatch. Distinguish runtime that scales with a numeric value W (pseudo-polynomial) from polynomial time in input bit length, and identify NP-hard problem families.

## Key Steps

1. For 0/1 Knapsack in O(W) space, loop over items in the outer loop and iterate `cap` backward from `capacity` down to `w` so each item is used at most once.
2. For unbounded knapsack (unlimited copies of each item), iterate `cap` forward from `w` up to `capacity` instead.
3. For two-sequence DP (LCS or Edit Distance), allocate an `(m + 1) x (n + 1)` grid with row 0 and column 0 representing empty prefixes.
4. Before trying to optimize an exponential search into polynomial time, check whether the problem matches a known NP-hard family (Knapsack with huge W, TSP, Subset Sum, Graph Coloring) where pseudo-polynomial DP, pruning, or approximation is the right tool.

## Watch Out

Iterating capacity forward (`range(w, capacity + 1)`) in 1D 0/1 Knapsack silently turns the algorithm into unbounded knapsack by reusing the updated `dp[cap - w]` from the same item; for `w=2, v=3, cap=5`, forward iteration wrongly returns 6 from taking item 0 twice. In Python, also never initialize a 2D table with `[ [0] * (n + 1) ] * (m + 1)`, which makes every row alias the same list object.

## Diagrams

![Line chart with item count n on the horizontal axis and state count on the vertical axis, comparing an exponential brute-force curve against a linear fixed-capacity DP line as the exponential curve rises steeply past the linear line.](./assets/diagrams/classic-dp-patterns-knapsack-and-sequences-picture-1.svg)

## Connections

- **Interactive lesson:** [Knapsack, LCS and P vs NP awareness on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences.md)
- **Previous in unit:** [Dynamic programming: memo and tables](./dynamic-programming-memoization-and-tabulation.md)
- **Builds on:** [Dynamic programming: memo and tables](../../data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation.md) — Extends 1D DP state transitions to two-dimensional item-capacity and dual-prefix DP tables.
- **Builds on:** [Big-O time and space complexity](../../data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity.md) — Distinguishes polynomial time in input bit length from pseudo-polynomial numeric bounds to frame P versus NP.
