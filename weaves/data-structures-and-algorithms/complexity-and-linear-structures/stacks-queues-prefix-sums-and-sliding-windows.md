---
id: c71f9938-d294-54a6-9019-1136db0ad690
slug: stacks-queues-prefix-sums-and-sliding-windows
title: Stacks, queues and sliding windows
summary: A stack enforces Last-In, First-Out (LIFO) order at one end, while a queue enforces First-In,
  First-Out (FIFO) order across opposite ends, and a deque supports O(1) operations at both ends.
extractiveSummary: A stack enforces Last-In, First-Out (LIFO) order at one end, while a queue enforces
  First-In, First-Out (FIFO) order across opposite ends, and a deque supports O(1) operations at both
  ends.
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
  - data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect
  - data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts
  - data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Stacks, queues and sliding windows

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Complexity and linear structures on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A stack enforces Last-In, First-Out (LIFO) order at one end, while a queue enforces First-In, First-Out (FIFO) order across opposite ends, and a deque supports O(1) operations at both ends. Prefix sums precompute running totals for O(1) range-sum queries, and sliding windows maintain a moving subarray aggregate in linear O(n) time.

## Core Rule

Use a Python list as a LIFO stack (`append` and `pop`), use `collections.deque` as a FIFO queue (`append` and `popleft`), build a length n + 1 prefix-sum array for O(1) range sums, and update a fixed-size sliding-window sum in O(1) per shift by subtracting the outgoing value and adding the incoming value.

## Key Steps

1. For bracket matching, push each opening delimiter onto a stack, reject any closing delimiter when the stack is empty or when `stack.pop()` does not match it, and reject the input if any opening delimiters remain on the stack at the end.
2. For FIFO queues in Python, import `deque` from `collections` and use `append` at the rear with `popleft` at the front.
3. For range sums, precompute `prefix = [0]` and append `prefix[-1] + x` for each x; read sum of `[l, r)` as `prefix[r] - prefix[l]`.
4. For a fixed-width sliding window of size k, sum the first k elements once to initialize the window sum, then on each index i >= k add `nums[i]` and subtract `nums[i - k]`.

## Watch Out

Never use `list.pop(0)` to implement a queue in Python: removing index 0 shifts every remaining element in O(n) time, turning an O(n) queue loop into O(n^2). Also avoid variable-size shrinking sliding windows when an array contains negative numbers, because shrinking no longer monotonically reduces the sum; use prefix sums with a hash map instead.

## Diagrams

![Left-to-right flow diagram splitting from Push/Enq into two paths: the LIFO path enters Stack top and pops the Last out; the FIFO path enters Queue and dequeues the First out.](./assets/diagrams/stacks-queues-prefix-sums-and-sliding-windows-picture-1.svg)

## Connections

- **Interactive lesson:** [Stacks, queues and sliding windows on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md)
- **Previous in unit:** [Arrays, linked lists and two pointers](./dynamic-arrays-linked-lists-and-two-pointers.md)
- **Builds on:** [Arrays, linked lists and two pointers](../../data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md) — Uses the O(n) front-shift cost of contiguous arrays to motivate collections.deque for O(1) FIFO queues.
- **Comes back in:** [Counting sort, radix sort, quickselect](../../data-structures-and-algorithms/hashing-and-sorting/counting-radix-sort-and-quickselect.md) — Uses prefix sums over frequency buckets to place items stably into their sorted output indices in counting sort.
- **Comes back in:** [Binary trees, traversals and BSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md) — Uses a FIFO collections.deque to traverse binary trees in breadth-first level order.
- **Comes back in:** [Graphs, BFS, DFS and topological sort](../../data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md) — Uses a FIFO queue to guarantee BFS visits graph vertices in non-decreasing hop order.
