---
id: 6f7e566c-433c-599f-9b83-d50c16be3f40
slug: graph-representations-bfs-dfs-and-topological-sort
title: Graphs, BFS, DFS and topological sort
summary: A graph models entities as vertices V and relationships as edges E, stored compactly as an adjacency
  list in O(V + E) space or an adjacency matrix in O(V^2) space.
extractiveSummary: A graph models entities as vertices V and relationships as edges E, stored compactly
  as an adjacency list in O(V + E) space or an adjacency matrix in O(V^2) space.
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
  - data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries
  - data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows
  - data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees
  - data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Graphs, BFS, DFS and topological sort

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Trees, heaps and graphs on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A graph models entities as vertices V and relationships as edges E, stored compactly as an adjacency list in O(V + E) space or an adjacency matrix in O(V^2) space. Breadth-first search (BFS) finds shortest unweighted paths in O(V + E) time, depth-first search (DFS) explores reachability and cycles, Kahn's algorithm topologically orders directed acyclic graphs (DAGs), and Union-Find tracks connected components near O(1) per operation.

## Core Rule

Store sparse graphs in adjacency lists so BFS, DFS, and Kahn's topological sort each run in O(V + E) time. Mark vertices visited when enqueued in BFS to guarantee shortest unweighted hop counts, and use Union-Find with path compression to maintain undirected components.

## Key Steps

1. Represent a graph as a dictionary mapping each vertex to a list of its outgoing neighbors (`{u: [v1, v2, ...]}`), adding both directions for undirected edges.
2. For BFS shortest hops, initialize `dist = {start: 0}` and `q = deque([start])`, then repeatedly remove the front vertex with `q.popleft()` (preserving FIFO order) and set `dist[v] = dist[u] + 1` before appending each unvisited neighbor `v` to `q`.
3. For Kahn's topological sort, initialize `indeg[u] = 0` for all vertices, increment `indeg[v]` per edge `u -> v`, queue 0-in-degree vertices, then drain the queue by appending each popped vertex `u` to `order`, decrementing `indeg[v]` for each outgoing neighbor `v`, and queueing `v` whenever `indeg[v]` reaches 0; finally verify `len(order) == len(graph)` to detect cycles.
4. For Union-Find, compress parent links during `find(x)` and check `find(a) == find(b)` to test connectivity or detect an undirected cycle before uniting.

## Watch Out

Marking a vertex visited only when popped from the BFS queue (instead of when enqueued) lets the same vertex be queued multiple times, bloating queue size and runtime on dense graphs. Also remember that a directed cycle cannot be detected with a single boolean visited set in DFS: reaching an already-finished vertex along another branch is not a cycle, whereas reaching an active vertex on the current recursion path is, so you need three states (unvisited, active on current path, finished) or Kahn's remaining-count check.

## Diagrams

![Left-to-right directed acyclic graph with edges A to B, A to C, B to D, C to D, and D to E. Valid topological orderings include A, B, C, D, E and A, C, B, D, E.](./assets/diagrams/graph-representations-bfs-dfs-and-topological-sort-picture-1.svg)

## Connections

- **Interactive lesson:** [Graphs, BFS, DFS and topological sort on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md)
- **Previous in unit:** [Binary heaps, priority queues and tries](./heaps-priority-queues-and-tries.md)
- **Next in unit:** [Dijkstra, Bellman-Ford and MSTs](./dijkstra-shortest-paths-and-minimum-spanning-trees.md)
- **Builds on:** [Stacks, queues and sliding windows](../../data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md) — Uses a FIFO queue to guarantee BFS visits graph vertices in non-decreasing hop order.
- **Builds on:** [Binary trees, traversals and BSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/binary-trees-traversals-and-bsts.md) — Generalizes tree DFS and BFS traversals to arbitrary graphs by adding a visited set to handle cycles.
- **Comes back in:** [Dijkstra, Bellman-Ford and MSTs](../../data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees.md) — Applies Union-Find cycle detection inside Kruskal's algorithm to build a minimum spanning tree.
- **Comes back in:** [Dynamic programming: memo and tables](../../data-structures-and-algorithms/algorithm-design-paradigms/dynamic-programming-memoization-and-tabulation.md) — Interprets bottom-up DP tabulation as evaluating states in topological order of an acyclic dependency DAG.
