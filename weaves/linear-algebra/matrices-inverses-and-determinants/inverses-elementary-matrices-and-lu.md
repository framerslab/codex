---
id: 83cadd84-063c-5d92-a41a-12b43e2df387
slug: inverses-elementary-matrices-and-lu
title: Matrix inverses and LU factorization
summary: Think of a matrix inverse as an undo machine that recovers every input vector cleanly from its
  output.
extractiveSummary: Think of a matrix inverse as an undo machine that recovers every input vector cleanly
  from its output.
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
  - linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref
  - linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Matrix inverses and LU factorization

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Matrices, inverses, and determinants on [Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a matrix inverse as an undo machine that recovers every input vector cleanly from its output. Formally, an n × n matrix A is **invertible** (nonsingular) when an n × n matrix A⁻¹ satisfies AA⁻¹ = A⁻¹A = Iₙ. Running Gauss-Jordan elimination on the augmented matrix [A | I] reduces it to [I | A⁻¹] whenever A is invertible (whereas a singular A cannot reduce its left block to I). Recording the forward elimination steps in lower-triangular **elementary matrices** likewise yields **LU factorization** A = LU (or PA = LU when row swaps are needed), which saves arithmetic across repeated solves.

## Core Rule

A square n × n matrix A is invertible if and only if any of these equivalent Invertible Matrix Theorem conditions holds: A has n pivots (rank n), RREF(A) = Iₙ, Ax = 0 has only x = 0, Ax = b has a unique solution for every b ∈ ℝⁿ, or det(A) ≠ 0. For invertible n × n matrices A and B of the same size, (AB)⁻¹ = B⁻¹A⁻¹ and (A^{T})⁻¹ = (A⁻¹)^{T}. An n × n elementary matrix E is formed by applying one elementary row operation to Iₙ, so left-multiplying any n × p matrix by E performs that operation, and E⁻¹ is formed by applying the inverse row operation to Iₙ. When forward elimination reaches upper-triangular U using only row replacements Rᵢ ← Rᵢ − lᵢⱼRⱼ (with no row swaps and no row scalings), it produces A = LU where L has 1s on its diagonal and each multiplier lᵢⱼ in entry (i, j) below the diagonal.

## Key Steps

1. For a 2 × 2 matrix [a, b; c, d], compute det = ad − bc; if nonzero, write A⁻¹ = [[1|ad − bc]] [d, −b; −c, a].
2. For larger matrices, form [A | I] and row-reduce to RREF; if the left block reaches I, the right block is A⁻¹; if a zero row appears on the left, A is singular.
3. To build the n × n elementary matrix E for a single row operation, apply that row operation to the identity matrix Iₙ; to find E⁻¹, apply the inverse row operation to Iₙ (swap the same rows, divide the scaled row by c, or flip the sign of the row-replacement multiple).
4. To compute A = LU (when no row swaps are needed), reduce A to upper-triangular U using only row replacements Rᵢ ← Rᵢ − lᵢⱼRⱼ and store each multiplier lᵢⱼ directly in position (i, j) of L.
5. To solve Ax = b using A = LU when A is invertible (so every diagonal entry of U is nonzero), solve Lc = b by forward substitution, then solve Ux = c by back-substitution; if U has a zero on its diagonal, handle Ux = c as a general upper-triangular system that may have free variables or no solution.

## Watch Out

Writing (AB)⁻¹ = A⁻¹B⁻¹ or (A + B)⁻¹ = A⁻¹ + B⁻¹. Product inverses reverse order to B⁻¹A⁻¹, and sums of matrices almost never invert term by term (for instance, I + (−I) = 0 is not even invertible).

## Diagrams

![Solving Ax = b with LU factorization](./assets/diagrams/inverses-elementary-matrices-and-lu-picture-1.svg)

## Connections

- **Interactive lesson:** [Matrix inverses and LU factorization on Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu.md)
- **Previous in unit:** [Matrix multiplication and transposes](./matrix-multiplication-and-transposes.md)
- **Next in unit:** [Determinants as signed volume](./determinants-area-and-row-operations.md)
- **Builds on:** [Gaussian elimination and RREF](../../linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref.md) — Running Gauss-Jordan reduction to RREF on [A | I] to compute A⁻¹
- **Builds on:** [Matrix multiplication and transposes](../../linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes.md) — Encoding elementary row operations as left-multiplied elementary matrices EA
- **Comes back in:** [Determinants as signed volume](../../linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations.md) — Reading det(A) as the product of all n diagonal entries of U from LU factorization
