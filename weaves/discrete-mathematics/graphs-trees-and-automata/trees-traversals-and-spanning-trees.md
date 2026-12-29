---
id: cc92e471-7f7c-50c8-b333-26239eb4fd96
slug: trees-traversals-and-spanning-trees
title: Trees, BFS/DFS, and spanning trees
summary: 'Picture folders nested inside a main drive starting from one top folder: the top folder has
  no parent, and every item below it sits under one parent with a single path back to the top and zero
  circular loops.'
extractiveSummary: 'Picture folders nested inside a main drive starting from one top folder: the top folder
  has no parent, and every item below it sits under one parent with a single path back to the top and
  zero circular loops.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - graphs-trees-and-automata
tags:
- discrete-mathematics
- distilled-summary
- graphs-trees-and-automata
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths
  - discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Trees, BFS/DFS, and spanning trees

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Graphs, trees, and automata on [Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture folders nested inside a main drive starting from one top folder: the top folder has no parent, and every item below it sits under one parent with a single path back to the top and zero circular loops. In graph theory, a **tree** is a connected acyclic graph, equivalently a graph with a unique simple path between every pair of vertices and exactly **|E| = |V| − 1** edges. Picking a **root** turns a tree into a parent-child hierarchy (in a **binary tree**, each node has at most one left child and one right child, and a **binary search tree (BST)** places smaller keys left and larger keys right). Now picture a small campus network where redundant cable loops link the buildings: exploring outward level by level (**BFS** with a queue) finds fewest-hop routes, following one corridor to its end before backtracking (**DFS** with a stack) exposes cycles, and keeping the cheapest cycle-free cables linking all buildings builds a **minimum spanning tree (MST)**. On any finite graph, BFS and DFS span the vertices reachable from the start (which on a finite undirected graph is that vertex's connected component, and restarting across unvisited vertices builds a spanning forest across all components), while greedy cut rules find MSTs on finite connected weighted undirected graphs.

## Core Rule

For a finite undirected n-vertex graph G, any two of (1) connected, (2) acyclic, and (3) |E| = n − 1 imply the third (making G a tree). Every finite, connected, weighted undirected graph has a Minimum Spanning Tree found greedily by Kruskal (cheapest non-cycle edges) or Prim (cheapest cut edges).

## Key Steps

1. Verify a graph is a tree by checking any two of the three conditions: connected, acyclic, or |E| = |V| − 1 (a forest with c components has |E| = |V| − c).
2. Walk a rooted binary tree recursively: Preorder visits (Root, Left, Right), Inorder visits (Left, Root, Right), and Postorder visits (Left, Right, Root). On a BST, because every left-subtree key is smaller than the root and every right-subtree key is larger, Inorder prints all keys in ascending sorted order. (Measure tree height h as the number of edges on the longest root-to-leaf path, so a single root has h = 0.)
3. Trace BFS using a FIFO queue: mark the start node visited (distance 0, no parent) and enqueue it; repeatedly dequeue the front vertex u, and for each unvisited neighbor v, mark v visited immediately, record parent(v) = u and distance(v) = distance(u) + 1, and enqueue v so no vertex enters the queue twice; afterward, follow parent links backward from any reached target to the start to recover a shortest unweighted path.
4. On a directed graph (whose edges are ordered arrows u → v), run DFS to detect directed cycles (an edge to a vertex currently on the active recursion stack). A vertex's finish time is the moment its DFS call returns after every outgoing neighbor has been fully explored. If no directed cycle exists, the graph is a directed acyclic graph (DAG) and reversing the finish order gives a topological order: for example, on the 3-node DAG with edges A → B, A → C, and B → C, starting at A (exploring B before C) visits A → B → C, finishes C first (no outgoing edges), then B, then A (seeing C already finished, not active), giving finish order C, B, A and topological order A, B, C.
5. Build a Minimum Spanning Tree on n vertices by Kruskal's algorithm: sort edges by increasing weight and add each edge that does not create a cycle until n − 1 edges are chosen.

## Watch Out

Treating |E| = |V| − 1 alone as a tree test without also confirming connectivity or acyclicity, or running unweighted BFS on a weighted graph (BFS minimizes edge count, not total edge weight, so a 1-edge path of weight 10 is chosen ahead of a 2-edge path of total weight 2).

## Diagrams

![Binary search tree (7 nodes, 6 edges)](./assets/diagrams/trees-traversals-and-spanning-trees-picture-1.svg)

## Connections

- **Interactive lesson:** [Trees, BFS/DFS, and spanning trees on Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees.md)
- **Previous in unit:** [Graphs, degrees, and Euler paths](./graphs-degrees-and-paths.md)
- **Next in unit:** [Planarity, coloring, and matching](./planarity-coloring-and-matching.md)
- **Builds on:** [Graphs, degrees, and Euler paths](../../discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths.md) — Combining the Handshaking Lemma with |E| = |V| − 1 to analyze vertex degrees and leaf counts in trees
- **Builds on:** [Strong induction and invariants](../../discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md) — Using structural induction to prove recursive invariants such as L = I + 1 on full binary trees
