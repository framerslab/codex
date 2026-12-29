---
id: 2865d667-1370-5128-a0a6-4923af917286
slug: big-o-time-and-space-complexity
title: Big-O time and space complexity
summary: Asymptotic complexity describes how an algorithm's running time and auxiliary memory grow as
  the input size n becomes large.
extractiveSummary: Asymptotic complexity describes how an algorithm's running time and auxiliary memory
  grow as the input size n becomes large.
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
  prerequisites: &id001 []
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis
  - data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants
  - data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Big-O time and space complexity

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Complexity and linear structures on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Asymptotic complexity describes how an algorithm's running time and auxiliary memory grow as the input size n becomes large. Big-O gives an upper bound, Big-Omega gives a lower bound, and Big-Theta gives a tight bound from both sides. By dropping constant multipliers and lower-order terms, asymptotic bounds compare algorithms independently of hardware speed.

## Core Rule

Drop constant factors and lower-order terms to classify worst-case time and auxiliary space by their dominant growth rate in n. Write O(g(n)) for an upper bound, Omega(g(n)) for a lower bound, and Theta(g(n)) when upper and lower bounds match.

## Key Steps

1. Define the input size n (for example, list length or number of digits) and choose the dominant basic operation to count.
2. Sum work across sequential blocks by keeping the largest term, and multiply work across nested loops.
3. Evaluate worst-case inputs unless average-case or best-case behavior is explicitly asked for.
4. Count auxiliary space separately by tracking every new container and active call-stack frame created during execution.

## Watch Out

Do not confuse Big-O with worst case: Big-O is an upper-bound notation that can describe best, average, or worst case, and O(n^2) technically upper-bounds a linear function too. Also watch hidden loops inside Python built-ins: calling `x in a_list` inside a loop over n items is O(n^2), not O(n).

## Diagrams

![Line chart with input size n on the horizontal axis and step count on the vertical axis, plotting three curves for O(log n), O(n), and O(n^2) where the logarithmic curve stays low, the linear curve rises steadily, and the quadratic curve climbs steeply.](./assets/diagrams/big-o-time-and-space-complexity-picture-1.svg)

## Connections

- **Interactive lesson:** [Big-O time and space complexity on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/big-o-time-and-space-complexity.md)
- **Next in unit:** [Recursion trees and amortized analysis](./recursion-and-amortized-analysis.md)
- **Comes back in:** [Recursion trees and amortized analysis](../../data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md) — Extends asymptotic growth bounds from simple loops to recursion trees and aggregate amortized sequences.
- **Comes back in:** [Binary search and loop invariants](../../data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants.md) — Classifies interval-halving search as O(log n) time and O(1) auxiliary space.
- **Comes back in:** [Knapsack, LCS and P vs NP awareness](../../data-structures-and-algorithms/algorithm-design-paradigms/classic-dp-patterns-knapsack-and-sequences.md) — Distinguishes polynomial time in input bit length from pseudo-polynomial numeric bounds to frame P versus NP.
