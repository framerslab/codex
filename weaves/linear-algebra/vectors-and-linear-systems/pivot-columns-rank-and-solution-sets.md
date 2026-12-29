---
id: a04b85e2-8306-59e8-a9fe-4b5a21494f68
slug: pivot-columns-rank-and-solution-sets
title: Rank, free variables, and solutions
summary: Once an augmented matrix [A | b] reaches reduced row echelon form, its **pivot columns** classify
  the solution count and identify which variables are pivot variables and which are free (while the remaining
  entries...
extractiveSummary: Once an augmented matrix [A | b] reaches reduced row echelon form, its **pivot columns**
  classify the solution count and identify which variables are pivot variables and which are free (while
  the remaining entries...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - vectors-and-linear-systems
tags:
- distilled-summary
- linear-algebra
- mathematics
- quarry-school
- vectors-and-linear-systems
relationships:
  prerequisites: &id001
  - linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces
  - linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension
  - linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Rank, free variables, and solutions

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vectors and linear systems on [Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Once an augmented matrix [A | b] reaches reduced row echelon form, its **pivot columns** classify the solution count and identify which variables are pivot variables and which are free (while the remaining entries determine the actual solution values). The **rank** r is the count of pivots in A: a pivot in the augmented column signals an inconsistent system with no solution; when the system is consistent (no pivot in the augmented column), r = n pivots gives a unique solution, and r < n leaves n − r **free variables** whose choices parameterize infinitely many solutions.

## Core Rule

For an m × n system Ax = b with RREF of [A | b]: (1) Inconsistent (0 solutions) if and only if the augmented column has a pivot (a row [0 ... 0 | 1]). (2) Consistent with a unique solution if consistent and r = n (no free variables). (3) Consistent with infinitely many solutions if consistent and r < n (n − r free variables). A homogeneous system Ax = 0 is always consistent and has nontrivial solutions if and only if r < n.

## Key Steps

1. Reduce [A | b] to RREF and locate every leading 1.
2. Check for a contradiction row [0 ... 0 | c] with c ≠ 0; if present, stop and report no solution.
3. Label variables in pivot columns as pivot variables and variables in non-pivot columns as free variables.
4. Solve each pivot row for its pivot variable in terms of the free variables.
5. Write the solution vector x = x_{p} + t₁s₁ + ... + t_{k}s_{k} by separating constants from each free variable's coefficient vector.

## Watch Out

Confusing a zero row [0, ..., 0 | 0] (such as [0, 0, 0 | 0] for three unknowns) with inconsistency or assuming it always forces free variables. A zero row adds no contradiction and means fewer pivots than rows (not necessarily fewer pivots than variables: for example, [1 | 2] and [0 | 0] still has full column rank with unique solution x = 2); inconsistency is signaled by a contradiction row [0, ..., 0 | c] with all zero coefficients and c ≠ 0.

## Diagrams

![Classifying Ax = b from RREF](./assets/diagrams/pivot-columns-rank-and-solution-sets-picture-1.svg)

## Connections

- **Interactive lesson:** [Rank, free variables, and solutions on Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md)
- **Previous in unit:** [Gaussian elimination and RREF](./gaussian-elimination-and-rref.md)
- **Builds on:** [Gaussian elimination and RREF](../../linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref.md) — Reducing an augmented matrix [A | b] via elementary row operations to its unique RREF with unit pivots
- **Comes back in:** [Vector spaces and subspaces](../../linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces.md) — Identifying the nullspace N(A) as the homogeneous solution subspace of Ax = 0
- **Comes back in:** [Independence, basis, and dimension](../../linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md) — Testing linear independence by checking whether every column holds a pivot with zero free variables
- **Comes back in:** [Four subspaces and rank-nullity](../../linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md) — Linking pivot count r and free-variable count n − r through the Rank-Nullity Theorem
