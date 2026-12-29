---
id: 837d9424-5ea6-58c2-81a0-c5e9fec13ae1
slug: dijkstra-shortest-paths-and-minimum-spanning-trees
title: Dijkstra, Bellman-Ford and MSTs
summary: On weighted graphs, Dijkstra's algorithm computes single-source shortest paths in O((V + E) log
  V) time when all edge weights are non-negative, while Bellman-Ford handles negative edge weights and
  detects negative...
extractiveSummary: On weighted graphs, Dijkstra's algorithm computes single-source shortest paths in O((V
  + E) log V) time when all edge weights are non-negative, while Bellman-Ford handles negative edge weights
  and detects negative...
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
  - data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Dijkstra, Bellman-Ford and MSTs

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Trees, heaps and graphs on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

On weighted graphs, Dijkstra's algorithm computes single-source shortest paths in O((V + E) log V) time when all edge weights are non-negative, while Bellman-Ford handles negative edge weights and detects negative cycles in O(V * E) time. Minimum spanning tree (MST) algorithms, Kruskal's and Prim's, connect all vertices of an undirected weighted graph at minimum total edge weight using the cut property.

## Core Rule

Use Dijkstra with a min-heap in O((V + E) log V) for non-negative weighted shortest paths, Bellman-Ford in O(V * E) whenever negative weights or negative-cycle detection are needed, and Kruskal's or Prim's algorithm to build a minimum spanning tree of V - 1 edges.

## Key Steps

1. In Dijkstra with Python's `heapq`, push `(new_dist, v)` on every relaxation and skip stale heap entries immediately with `if d > dist[u]: continue`.
2. In Bellman-Ford, repeat edge relaxation over all edges `V - 1` times; run one extra pass and flag a negative cycle if any `dist[u] + w < dist[v]`.
3. In Kruskal's MST, sort `(weight, u, v)` tuples ascending, scan each edge in order, accept it when `find(u) != find(v)` and immediately unite the two components (`parent[rv] = ru`), and skip cycle-closing edges where `find(u) == find(v)` (stopping early once V - 1 edges are chosen is an optional optimization on a connected graph).
4. Check graph properties before choosing: unweighted -> BFS, DAG -> topological relaxation in O(V + E), non-negative weights -> Dijkstra, negative weights -> Bellman-Ford.

## Watch Out

Running Dijkstra on a graph with negative edge weights can return a wrong answer permanently once a vertex is settled early: a shorter path using a negative edge might arrive later. Also never confuse a shortest-path tree with an MST: minimizing total edge sum across all nodes is different from minimizing distance from a single root.

## Diagrams

![Left-to-right directed weighted graph showing vertices S, A, B, C, and T connected by labeled edges from source S to target T.](./assets/diagrams/dijkstra-shortest-paths-and-minimum-spanning-trees-picture-1.svg)

## Connections

- **Interactive lesson:** [Dijkstra, Bellman-Ford and MSTs on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/trees-heaps-and-graphs/dijkstra-shortest-paths-and-minimum-spanning-trees.md)
- **Previous in unit:** [Graphs, BFS, DFS and topological sort](./graph-representations-bfs-dfs-and-topological-sort.md)
- **Builds on:** [Binary heaps, priority queues and tries](../../data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md) — Uses a min-heap priority queue to extract the closest unsettled vertex in O(log V) time during Dijkstra's algorithm.
- **Builds on:** [Graphs, BFS, DFS and topological sort](../../data-structures-and-algorithms/trees-heaps-and-graphs/graph-representations-bfs-dfs-and-topological-sort.md) — Applies Union-Find cycle detection inside Kruskal's algorithm to build a minimum spanning tree.
