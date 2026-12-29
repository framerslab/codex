---
id: a39932e7-dc7c-54c1-8e1c-e5120fe5b94d
slug: planarity-coloring-and-matching
title: Planarity, coloring, and matching
summary: Picture laying copper wires on a flat circuit board without crossings, scheduling exams into
  time slots so conflicting courses never collide, and assigning job applicants to roles they qualify
  for.
extractiveSummary: Picture laying copper wires on a flat circuit board without crossings, scheduling exams
  into time slots so conflicting courses never collide, and assigning job applicants to roles they qualify
  for.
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
  - discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees
  - discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Planarity, coloring, and matching

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Graphs, trees, and automata on [Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture laying copper wires on a flat circuit board without crossings, scheduling exams into time slots so conflicting courses never collide, and assigning job applicants to roles they qualify for. Those three everyday constraints lead to **planarity**, **graph coloring**, and **bipartite matching**. A **planar graph** can be drawn on a flat sheet with zero edge crossings; once fixed with a specific crossing-free drawing (which defines its faces), it is called a **plane graph**, where **Euler's formula** links vertices, edges, and regions to cap how densely edges can pack. **Graph coloring** assigns conflict-free labels to vertices to find the fewest needed colors **chi(G)**, while a matching pairs vertices along edges with no shared endpoints; in a finite bipartite graph (X, Y), a matching that covers every vertex in X is called an **X-saturating matching**, and writing **N(S)** for the neighborhood of S (all vertices in Y adjacent to at least one vertex in S), **Hall's Marriage Theorem** tests whether an X-saturating matching exists.

## Core Rule

Connected plane graph: V − E + F = 2 (counting the unbounded outer face; with c components, V − E + F = 1 + c). Simple planar graph with V ≥ 3: E ≤ 3V − 6; simple triangle-free planar graph with V ≥ 3: E ≤ 2V − 4. Kuratowski's Theorem: a finite graph is non-planar iff it contains a subdivision (obtained by inserting degree-2 vertices along edges) of K₅ or K_{3,3}. Four Color Theorem: every loopless planar graph has chi(G) ≤ 4. Hall's Theorem (finite bipartite graph (X, Y)): a matching covers all of X iff |N(S)| ≥ |S| for every subset S of X.

## Key Steps

1. On a connected plane drawing, count vertices V, edges E, and bounded plus 1 unbounded outer face F to check V − E + F = 2 (for a disconnected plane drawing with c components, check V − E + F = 1 + c).
2. To prove a simple graph with V ≥ 3 is non-planar, test whether E > 3V − 6 (or E > 2V − 4 when triangle-free), or exhibit a subdivision of K₅ or K_{3,3}.
3. Bound chi(G) from below with a clique (a set of k pairwise adjacent vertices, i.e., a copy of Kₖ, which requires at least k distinct colors, as the exam-scheduling triangle {M, P, C} shows) or an odd cycle (requiring at least 3 colors), and bound chi(G) from above with a valid greedy coloring; if the bounds disagree, narrow the gap using the structural checks in the tips.
4. To test whether a finite bipartite graph (X, Y) has an X-saturating matching, either exhibit the matching explicitly or find a bottleneck subset S of X with |N(S)| < |S| violating Hall's condition.
5. For stable matching (Gale-Shapley), unlike Hall's unweighted matching test (which only checks whether every vertex in X can be paired at all), two equal-sized groups each hold complete, strict preference rankings over the other side; a blocking pair is two people (a, b) not paired with each other who each prefer the other to their assigned partner, and a matching is stable when it has no blocking pair. Free proposers propose down their lists while receivers keep their best offer so far and reject others (e.g., if A and B both prefer 1 over 2, while 1 prefers B over A and 2 prefers A over B: both propose to 1, 1 holds B and rejects A, then A proposes to 2, yielding {(B, 1), (A, 2)}, which has no blocking pair because between the two pairs not matched to each other, A prefers 1 while 1 prefers assigned partner B, and B prefers assigned partner 1 over 2).

## Watch Out

Thinking that satisfying E ≤ 3V − 6 proves a graph IS planar (it is only a necessary condition: bipartite K_{4,4} has V = 8 and E = 16 ≤ 3(8) − 6 = 18, yet fails the triangle-free bound 16 ≤ 2(8) − 4 = 12 and is non-planar), or forgetting to count the unbounded outer region in Euler's formula V − E + F = 2.

## Diagrams

![Bipartite matching (heavy edges)](./assets/diagrams/planarity-coloring-and-matching-picture-1.svg)

## Connections

- **Interactive lesson:** [Planarity, coloring, and matching on Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching.md)
- **Previous in unit:** [Trees, BFS/DFS, and spanning trees](./trees-traversals-and-spanning-trees.md)
- **Next in unit:** [Finite automata and regular languages](./finite-automata-and-regular-languages.md)
- **Builds on:** [Graphs, degrees, and Euler paths](../../discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths.md) — Using bipartiteness (absence of odd cycles) for both 2-coloring and the triangle-free planar edge bound
