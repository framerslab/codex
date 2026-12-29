---
id: 6dfcd208-1aa3-5775-9ec8-1082d7ec34c6
slug: dynamic-programming-memoization-and-tabulation
title: 'Dynamic programming: memo and tables'
summary: Dynamic programming (DP) solves optimization and counting problems that combine optimal substructure
  with overlapping subproblems by computing each distinct state once and storing its answer.
extractiveSummary: Dynamic programming (DP) solves optimization and counting problems that combine optimal
  substructure with overlapping subproblems by computing each distinct state once and storing its answer.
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
  - data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking
  - data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Dynamic programming: memo and tables

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Algorithm design paradigms on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Dynamic programming (DP) solves optimization and counting problems that combine optimal substructure with overlapping subproblems by computing each distinct state once and storing its answer. Top-down memoization caches recursive calls on demand, whereas bottom-up tabulation fills a table iteratively in topological dependency order, collapsing exponential search trees into tables bounded by the number of distinct subproblem states (polynomial in input size for sequence problems like Edit Distance, or pseudo-polynomial when a state axis is a numeric target like `amount` or capacity `W`).

## Core Rule

For DP recurrences with acyclic dependencies, define four pieces in order: the state, the base cases, the recurrence transition, and an acyclic evaluation order (either top-down memoization or bottom-up tabulation); iterative DP methods such as value iteration handle cyclic Bellman dependencies through repeated updates. Total time is any separate setup cost plus the sum of all per-state work across evaluated states, bounded above by setup work plus the number of distinct states times a uniform per-state work bound.

## Key Steps

1. Define `dp[state]` in one plain sentence specifying exactly what optimal value or count it represents.
2. Fill base cases (such as `dp[0] = 0`) and initialize unreachable minimization states to a sentinel larger than any valid answer (such as `amount + 1` or `float('inf')`).
3. Write the recurrence expressing `dp[state]` in terms of strictly smaller subproblem states, and confirm the dependency graph is acyclic before using memoization or a single-pass table.
4. Choose an acyclic evaluation order: top-down memoization with `@lru_cache(maxsize=None)` or a bottom-up `for` loop filling smaller states before larger ones.

## Watch Out

Python's default recursion limit is around 1,000 frames, so deep top-down memoization (`amount = 5000`) can crash with `RecursionError` unless converted to bottom-up tabulation. Also ensure every argument passed to `@lru_cache` is hashable (use a `tuple` of coins, not a `list`) and never let a memoized or single-pass table recurrence depend on itself in a cycle (cyclic Bellman equations require iterative updates instead).

## Diagrams

![Left-to-right directed acyclic graph of subproblem states showing upstream states feeding into shared downstream states.](./assets/diagrams/dynamic-programming-memoization-and-tabulation-picture-1.svg)

## Connections

- **Interactive lesson:** [Dynamic programming: memo and tables on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation.md)
- **Previous in unit:** [Greedy choice, Huffman and backtracking](./greedy-algorithms-huffman-and-backtracking.md)
- **Next in unit:** [Knapsack, LCS and P vs NP awareness](./classic-dp-patterns-knapsack-and-sequences.md)
- **Builds on:** [Greedy choice, Huffman and backtracking](../../data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking.md) — Solves the non-canonical coin-change instance where the greedy choice failed by caching overlapping subproblems.
- **Builds on:** [Graphs, BFS, DFS and topological sort](../../data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md) — Interprets bottom-up DP tabulation as evaluating states in topological order of an acyclic dependency DAG.
- **Comes back in:** [Knapsack, LCS and P vs NP awareness](../../data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences.md) — Extends 1D DP state transitions to two-dimensional item-capacity and dual-prefix DP tables.
