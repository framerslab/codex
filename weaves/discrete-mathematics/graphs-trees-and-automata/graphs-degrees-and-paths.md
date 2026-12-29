---
id: ab7d14b9-4e0d-5de9-bf54-cba7dd23a9e7
slug: graphs-degrees-and-paths
title: Graphs, degrees, and Euler paths
summary: Picture a subway map stripped down to stations (**vertices** V) and direct track links (**edges**
  E), where a station's **degree** counts how many track ends meet there; in a simple graph G = (V, E),
  there are no...
extractiveSummary: Picture a subway map stripped down to stations (**vertices** V) and direct track links
  (**edges** E), where a station's **degree** counts how many track ends meet there; in a simple graph
  G = (V, E), there are no...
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
  - discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees
  - discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Graphs, degrees, and Euler paths

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Graphs, trees, and automata on [Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a subway map stripped down to stations (**vertices** V) and direct track links (**edges** E), where a station's **degree** counts how many track ends meet there; in a simple graph G = (V, E), there are no self-loops (edges from a vertex to itself) and at most one undirected track links any pair of distinct stations (whereas a multigraph allows parallel tracks). You can store that map either as a station-by-station neighbor list (**adjacency list**, e.g., station A lists neighbors B and C) or as a 0/1 **adjacency matrix** (putting 1 in row A, column B when a direct track links A and B, or an edge count for a multigraph). Counting track endpoints across all stations yields the **Handshaking Lemma** (∑ deg(v) = 2|E|).

## Core Rule

Handshaking Lemma (finite undirected graph): ∑_{v ∈ V} deg(v) = 2|E|. For a finite undirected graph with edges, an Euler circuit exists iff all positive-degree vertices lie in one connected component and every vertex has even degree; an open Euler trail exists iff all positive-degree vertices lie in one connected component and exactly 2 vertices have odd degree. An undirected graph is bipartite iff it contains no odd-length cycle.

## Key Steps

1. Choose a neighbor list (adjacency list) when a graph has relatively few edges compared to |V|² (it stores only the links that actually exist, using space proportional to |V| + |E|), or choose a 0/1 adjacency matrix (edge-count entries for multigraphs) when most vertex pairs are linked or when you want single-step edge lookup by reading row i, column j directly (at the cost of storing a |V| × |V| grid of all pairs).
2. Sum all vertex degrees and divide by 2 to verify the edge count via the Handshaking Lemma; reject any proposed degree sequence whose sum is odd.
3. Check Eulerian existence on a finite undirected graph with edges by first confirming all positive-degree vertices belong to one connected component (a maximal set of mutually reachable vertices: start from any positive-degree vertex and follow edges to mark every vertex reachable from it, verifying no positive-degree vertex stays unreached), then counting odd-degree vertices: 0 gives an Euler circuit; 2 gives an open Euler trail starting and ending at those two odd vertices; more than 2 gives neither.
4. Test bipartiteness by alternating two colors along a traversal from an uncolored starting vertex in each connected component: color the start Red, and whenever exploring from a colored vertex, assign the opposite color only to its uncolored neighbors; if an edge links two vertices already assigned the same color, report a conflict (an odd cycle exists and G is not bipartite).
5. Separate Euler (every edge once) from Hamilton (every vertex once): a graph can be Hamiltonian without being Eulerian (like the complete graph K₄, where all 4 vertices have odd degree 3) or Eulerian without being Hamiltonian.

## Watch Out

Claiming a graph with all even degrees automatically has an Euler circuit without checking that all positive-degree vertices lie in one connected component, or applying the Euler degree test to a Hamiltonian cycle question.

## Diagrams

![Euler path graph (2 odd degrees)](./assets/diagrams/graphs-degrees-and-paths-picture-1.svg)

## Connections

- **Interactive lesson:** [Graphs, degrees, and Euler paths on Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths.md)
- **Next in unit:** [Trees, BFS/DFS, and spanning trees](./trees-traversals-and-spanning-trees.md)
- **Builds on:** [Pigeonhole and inclusion-exclusion](../../discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion.md) — Applying the pigeonhole principle to prove degree collisions in simple graphs
- **Comes back in:** [Trees, BFS/DFS, and spanning trees](../../discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees.md) — Combining the Handshaking Lemma with |E| = |V| − 1 to analyze vertex degrees and leaf counts in trees
- **Comes back in:** [Planarity, coloring, and matching](../../discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching.md) — Using bipartiteness (absence of odd cycles) for both 2-coloring and the triangle-free planar edge bound
