---
id: 8d81ad53-f78f-5353-988e-bc98a7a27a8f
slug: binary-trees-traversals-and-bsts
title: Binary trees, traversals and BSTs
summary: A binary tree organizes nodes hierarchically with at most two children (left and right) per node,
  traversed by depth-first orders (preorder, inorder, postorder) or breadth-first level order.
extractiveSummary: A binary tree organizes nodes hierarchically with at most two children (left and right)
  per node, traversed by depth-first orders (preorder, inorder, postorder) or breadth-first level order.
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
  - data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows
  - data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries
  - data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Binary trees, traversals and BSTs

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Trees, heaps and graphs on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A binary tree organizes nodes hierarchically with at most two children (left and right) per node, traversed by depth-first orders (preorder, inorder, postorder) or breadth-first level order. A binary search tree (BST) adds the ordering invariant that every left-subtree key is smaller and every right-subtree key is larger, supporting search and insert in O(h) time for tree height h.

## Core Rule

A valid BST enforces `all(left subtree) < node.val < all(right subtree)` at every node, so inorder traversal yields keys in sorted order and lookup and insertion follow a single downward path in O(h) time (a successful lookup can stop at an internal node, while insertion follows the path to an empty child position). Keeping height balanced at h = O(log n) guarantees logarithmic operations.

## Key Steps

1. For recursive DFS traversals, handle the base case `if root is None: return` first, then order `visit(root)` before (preorder), between (inorder), or after (postorder) recursing on `left` and `right`.
2. For BFS level-order traversal, return `[]` if `root is None`; otherwise seed a `collections.deque` with `root` and enqueue `node.left` and `node.right` only when each child is not `None` as each node is popped.
3. For BST search or insert, branch left when `val < node.val` and right when `val > node.val`, stopping at a match or empty link.
4. To validate a BST, pass allowable `(low, high)` bounds down the recursion instead of checking only immediate children.

## Watch Out

Checking only `node.left.val < node.val < node.right.val` does NOT validate a BST: a node with value 9 placed as the right child of 3 inside the left subtree of 8 satisfies the local check on 3 yet violates 8's left-subtree bound. Always propagate ancestor `(low, high)` bounds through every recursive call.

## Diagrams

![Top-down diagram of a binary search tree showing a root node with a left subtree of smaller keys and a right subtree of larger keys.](./assets/diagrams/binary-trees-traversals-and-bsts-picture-1.svg)

## Connections

- **Interactive lesson:** [Binary trees, traversals and BSTs on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md)
- **Next in unit:** [Binary heaps, priority queues and tries](./heaps-priority-queues-and-tries.md)
- **Builds on:** [Stacks, queues and sliding windows](../../data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md) — Uses a FIFO collections.deque to traverse binary trees in breadth-first level order.
- **Builds on:** [Binary search and loop invariants](../../data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants.md) — Extends midpoint halving on sorted arrays into dynamic subtree elimination along BST root-to-leaf paths.
- **Comes back in:** [Binary heaps, priority queues and tries](../../data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md) — Specializes complete binary tree structure into an array-backed min-heap with O(log n) height.
- **Comes back in:** [Graphs, BFS, DFS and topological sort](../../data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md) — Generalizes tree DFS and BFS traversals to arbitrary graphs by adding a visited set to handle cycles.
