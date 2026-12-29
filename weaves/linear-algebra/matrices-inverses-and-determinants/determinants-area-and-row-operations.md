---
id: f9bb655b-34bc-52eb-b171-d74e94a2bb34
slug: determinants-area-and-row-operations
title: Determinants as signed volume
summary: 'Picture zooming, shearing, or mirroring a unit square on a photograph: the area grows or shrinks
  by a scale factor, flips orientation when mirrored, or collapses flat to a line when squashed.'
extractiveSummary: 'Picture zooming, shearing, or mirroring a unit square on a photograph: the area grows
  or shrinks by a scale factor, flips orientation when mirrored, or collapses flat to a line when squashed.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - matrices-inverses-and-determinants
tags:
- distilled-summary
- linear-algebra
- mathematics
- matrices-inverses-and-determinants
- quarry-school
relationships:
  prerequisites: &id001
  - linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule
  - linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Determinants as signed volume

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Matrices, inverses, and determinants on [Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture zooming, shearing, or mirroring a unit square on a photograph: the area grows or shrinks by a scale factor, flips orientation when mirrored, or collapses flat to a line when squashed. The **determinant** det(A) of a square n × n matrix A is that signed factor by which the transformation x ↦ Ax scales n-dimensional area or volume, with a negative sign indicating an orientation flip. Three defining rules (det(I) = 1, row swaps negate det, and linearity in each row) let Gaussian elimination compute any determinant cleanly and test singularity: A is singular if and only if det(A) = 0.

## Core Rule

For square n × n matrices A and B: (1) det(Iₙ) = 1. (2) Swapping two rows negates det(A). (3) The determinant is linear in each row separately: holding all other rows fixed, adding two vectors in row i splits det(A) into the sum of two determinants (one with each vector in row i), and scaling row i by c scales det(A) by c (so scaling all n rows gives det(cA) = cⁿ det(A)). (4) Adding a multiple of one row to another leaves det(A) unchanged. (5) For any triangular matrix, det(A) equals the product of its diagonal entries. (6) det(AB) = det(A) det(B), det(A^{T}) = det(A), and A is invertible if and only if det(A) ≠ 0.

## Key Steps

1. Reduce square matrix A to upper-triangular form U using row swaps and row replacements (avoiding row scaling, or tracking any nonzero scaling factor c ≠ 0 explicitly).
2. Count the number s of row swaps performed.
3. Multiply all n diagonal entries of U together (including any zero) to obtain det(U).
4. Multiply by (−1)^{s} (and divide by any nonzero scalar factors you multiplied into rows during reduction) to get det(A).
5. Conclude A is singular if det(A) = 0 and invertible if det(A) ≠ 0.

## Watch Out

Writing det(cA) = c det(A) or det(A + B) = det(A) + det(B). Scaling an n × n matrix scales all n rows, giving cⁿ det(A), and determinants do not distribute across matrix addition.

## Diagrams

![Ae₁ from (0, 0) to (3, 1). Ae₂ from (0, 0) to (1, 2). Dashed guides: (3, 1) to (4, 3); (1, 2) to (4, 3).](./assets/diagrams/determinants-area-and-row-operations-picture-1.svg)

## Connections

- **Interactive lesson:** [Determinants as signed volume on Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations.md)
- **Previous in unit:** [Matrix inverses and LU factorization](./inverses-elementary-matrices-and-lu.md)
- **Next in unit:** [Cofactors, adjugate, and Cramer's rule](./cofactor-expansion-and-cramers-rule.md)
- **Builds on:** [Matrix inverses and LU factorization](../../linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu.md) — Reading det(A) as the product of all n diagonal entries of U from LU factorization
- **Comes back in:** [Cofactors, adjugate, and Cramer's rule](../../linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule.md) — Evaluating smaller (n − 1) × (n − 1) minor determinants inside cofactor expansion
- **Comes back in:** [Eigenvalues and eigenvectors](../../linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors.md) — Using the determinant singularity test det(A − λI) = 0 to find eigenvalues
