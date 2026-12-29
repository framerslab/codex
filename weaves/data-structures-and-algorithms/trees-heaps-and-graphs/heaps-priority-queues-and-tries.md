---
id: d9a39a35-04e9-5bc3-aae8-82d4eb7b9754
slug: heaps-priority-queues-and-tries
title: Binary heaps, priority queues and tries
summary: A binary heap implements a priority queue inside a compact array, offering O(1) peek at the minimum
  (or maximum), O(log n) push and pop, and O(n) bottom-up heapify.
extractiveSummary: A binary heap implements a priority queue inside a compact array, offering O(1) peek
  at the minimum (or maximum), O(log n) push and pop, and O(n) bottom-up heapify.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - trees-heaps-and-graphs
tags:
- computing
- data-structures-and-algorithms
- distilled-summary
- quarry-school
- trees-heaps-and-graphs
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts
  - data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort
  - data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees
  - data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Binary heaps, priority queues and tries

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Trees, heaps and graphs on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A binary heap implements a priority queue inside a compact array, offering O(1) peek at the minimum (or maximum), O(log n) push and pop, and O(n) bottom-up heapify. A trie (prefix tree) stores strings character by character along shared root-to-node paths, supporting O(L) insertion and prefix queries for a string of length L regardless of dictionary size.

## Core Rule

In a 0-based min-heap array of length n, every non-root node at index i (`1 <= i < n`) satisfies `a[(i - 1) // 2] <= a[i]`, giving O(1) peek, O(log n) push/pop, and O(n) `heapify`. In a trie, each edge is labeled with one character so lookup and prefix search take O(L) time in key length L.

## Key Steps

1. Use Python's `heapq` module (`heappush`, `heappop`, `heapreplace`, `heapify`) for min-heaps; negate numeric keys (or wrap priority tuples `(-prio, item)`) when you need a max-heap.
2. To keep the top k largest items in a stream, push the first k items into a min-heap until `len(heap) == k`; once full, `heap[0]` is the cutoff threshold, so replace it with `heapreplace` only when an incoming item is strictly larger than `heap[0]`.
3. Build a trie using nested dicts where each node maps characters to child dicts and stores a sentinel key like `"#": True` at completed words.
4. Distinguish `starts_with(prefix)` (walking every character succeeds) from `search(word)` (walking succeeds AND `"#" in node`).

## Watch Out

Do not assume a binary heap array is fully sorted: only parent-to-child order holds, so searching for an arbitrary element or finding the maximum in a min-heap still takes O(n) time. In a trie, forgetting the end-of-word sentinel (`"#"`) causes `search("ca")` to falsely report that `"ca"` was inserted when only `"cat"` exists.

## Diagrams

![Top-down diagram of a complete binary min-heap tree showing each node labeled with its array index and key, with every parent key less than or equal to its children.](./assets/diagrams/heaps-priority-queues-and-tries-picture-1.svg)

## Connections

- **Interactive lesson:** [Binary heaps, priority queues and tries on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md)
- **Previous in unit:** [Binary trees, traversals and BSTs](./binary-trees-traversals-and-bsts.md)
- **Next in unit:** [Graphs, BFS, DFS and topological sort](./graph-representations-bfs-dfs-and-topological-sort.md)
- **Builds on:** [Binary trees, traversals and BSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md) — Specializes complete binary tree structure into an array-backed min-heap with O(log n) height.
- **Builds on:** [Hash tables, collisions and load factor](../../data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor.md) — Stores each trie node's outgoing character edges in a hash-backed Python dictionary for O(1) step transitions.
- **Comes back in:** [Dijkstra, Bellman-Ford and MSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees.md) — Uses a min-heap priority queue to extract the closest unsettled vertex in O(log V) time during Dijkstra's algorithm.
- **Comes back in:** [Greedy choice, Huffman and backtracking](../../data-structures-and-algorithms/algorithm-design-paradigms/greedy-algorithms-huffman-and-backtracking.md) — Uses a min-heap to repeatedly extract and merge the two smallest symbol weights in Huffman coding.
