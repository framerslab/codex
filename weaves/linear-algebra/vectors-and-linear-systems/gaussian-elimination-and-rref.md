---
id: 74007c79-ecee-5216-b0cc-71075ac7a47a
slug: gaussian-elimination-and-rref
title: Gaussian elimination and RREF
summary: 'To read a matrix-vector product Ax, match each row i of the coefficient matrix A against the
  unknown vector x: the dot product of row i with x forms the left side of equation i, and the matching
  entry bᵢ of the...'
extractiveSummary: 'To read a matrix-vector product Ax, match each row i of the coefficient matrix A against
  the unknown vector x: the dot product of row i with x forms the left side of equation i, and the matching
  entry bᵢ of the...'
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
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets
  - linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Gaussian elimination and RREF

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vectors and linear systems on [Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

To read a matrix-vector product Ax, match each row i of the coefficient matrix A against the unknown vector x: the dot product of row i with x forms the left side of equation i, and the matching entry bᵢ of the right-hand vector b is its right side, packing the entire system into Ax = b. **Gaussian elimination** solves any linear system Ax = b by converting its augmented matrix [A | b] through three reversible **elementary row operations** until it reaches **row echelon form (REF)** or **reduced row echelon form (RREF)**. Every pivot marks a leading nonzero entry in its row, and in RREF every pivot equals 1 with zeros both above and below it so solutions read straight off.

## Core Rule

The three elementary row operations are: (1) swap two rows, (2) multiply a row by a nonzero scalar, and (3) replace a row by itself plus a scalar multiple of another row. A matrix is in row-echelon form (REF) when all zero rows sit at the bottom, each successive leading nonzero entry (pivot) sits strictly farther right than the pivot above it, and every entry below a pivot is 0. Every matrix has one unique reduced row-echelon form (RREF), which adds two conditions to REF: each pivot equals 1, and each pivot is the only nonzero entry in its column.

## Key Steps

1. Write the system as an augmented matrix [A | b], placing 0 for any missing variable.
2. Find the leftmost column with a nonzero entry at or below the current row; swap rows if needed to place a nonzero pivot at the top of that subcolumn.
3. To clear each entry a below a nonzero pivot p, add −[[a|p]] times the pivot row to that lower row so the entry becomes a + (−[[a|p]])p = 0 (forward elimination to REF).
4. Repeat downward and rightward across the remaining submatrix until no nonzero pivots remain.
5. Scale every pivot row so its pivot equals 1, then clear all entries above each pivot moving from rightmost pivot to leftmost (backward elimination to RREF).

## Watch Out

Applying a row operation to the coefficient columns while forgetting to apply the exact same operation to the augmented right-hand-side column, or multiplying a row by 0 (which destroys an equation).

## Diagrams

![Augmented \[A | b\]. Columns: x, y, z, rhs. Row 1: 1, 2, -1, 3. Row 2: 2, 5, 1, 13. Row 3: 1, 2, 1, 7](./assets/diagrams/gaussian-elimination-and-rref-picture-1.svg)

## Connections

- **Interactive lesson:** [Gaussian elimination and RREF on Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref.md)
- **Previous in unit:** [Dot products, norms, and angles](./dot-products-norms-and-cross-products.md)
- **Next in unit:** [Rank, free variables, and solutions](./pivot-columns-rank-and-solution-sets.md)
- **Comes back in:** [Rank, free variables, and solutions](../../linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md) — Reducing an augmented matrix [A | b] via elementary row operations to its unique RREF with unit pivots
- **Comes back in:** [Matrix inverses and LU factorization](../../linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu.md) — Running Gauss-Jordan reduction to RREF on [A | I] to compute A⁻¹
