---
id: ba6c9717-9f3f-5a63-8e5f-8cbbcb293fbf
slug: orthogonal-subspaces-and-projections
title: Orthogonal subspaces and projections
summary: 'Picture stretching the shortest taut string from a point in the air to a wide flat plane: the
  string meets the plane at a right angle and marks the single closest point on that plane.'
extractiveSummary: 'Picture stretching the shortest taut string from a point in the air to a wide flat
  plane: the string meets the plane at a right angle and marks the single closest point on that plane.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - orthogonality-and-least-squares
tags:
- distilled-summary
- linear-algebra
- mathematics
- orthogonality-and-least-squares
- quarry-school
relationships:
  prerequisites: &id001
  - linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization
  - linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression
  - machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Orthogonal subspaces and projections

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Orthogonality and least squares on [Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture stretching the shortest taut string from a point in the air to a wide flat plane: the string meets the plane at a right angle and marks the single closest point on that plane. In ℝⁿ, two subspaces V and W are **orthogonal** when every vector in V dots to 0 with every vector in W, and the **orthogonal complement** of W holds every vector perpendicular to W. The **orthogonal projection** p = Pb of b onto W = C(A) finds the unique vector in W closest to b by forcing the residual error e = b − p to be perpendicular to W, where the projection matrix P maps every input b to its closest point in W (leaving vectors already in W unchanged, P² = P).

## Core Rule

For a nonzero line along a: p = [[a^{T}b|a^{T}a]] a and P = [[aa^{T}|a^{T}a]]. For subspace W = C(A) where A has independent columns: solve A^{T}Ax̂ = A^{T}b so p = Ax̂ = Pb with P = A(A^{T}A)⁻¹A^{T} and residual e = b − p ∈ N(A^{T}). Every orthogonal projection matrix satisfies P² = P (projecting twice changes nothing) and P^{T} = P (symmetric). Moreover, I − P projects onto the orthogonal complement of W.

## Key Steps

1. To project b onto a single nonzero vector a, compute scalar x̂ = [[a^{T}b|a^{T}a]] and set p = x̂a.
2. To project b onto C(A) (independent columns), compute A^{T}A and A^{T}b.
3. Solve the square system A^{T}Ax̂ = A^{T}b for x̂.
4. Compute the projection p = Ax̂ and residual error e = b − p.
5. Verify orthogonality by confirming A^{T}e = 0 and ||b||² = ||p||² + ||e||².

## Watch Out

Trying to cancel A(A^{T}A)⁻¹A^{T} into A(A⁻¹(A^{T})⁻¹)A^{T} = I for a rectangular matrix A. When A is tall (m > n) with n linearly independent columns, A is not square and has no inverse, so A(A^{T}A)⁻¹A^{T} is a rank-n projection matrix, never I_{m}.

## Diagrams

![b from (0, 0) to (1, 3). p from (0, 0) to (2, 1). e from (2, 1) to (1, 3). Dashed guides: (0, 0) to (4, 2).](./assets/diagrams/orthogonal-subspaces-and-projections-picture-1.svg)

## Connections

- **Interactive lesson:** [Orthogonal subspaces and projections on Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md)
- **Next in unit:** [Gram-Schmidt and QR factorization](./gram-schmidt-and-qr-factorization.md)
- **Builds on:** [Four subspaces and rank-nullity](../../linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md) — Placing the projection error e = b − p in the left nullspace N(A^{T}) orthogonal to C(A)
- **Comes back in:** [Gram-Schmidt and QR factorization](../../linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization.md) — Subtracting orthogonal projections onto prior basis vectors at every step of Gram-Schmidt
- **Comes back in:** [Least squares and normal equations](../../linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md) — Deriving the normal equations A^{T}Ax̂ = A^{T}b from orthogonality of the residual to C(A)
- **Comes back in:** [PCA, SVD, and embeddings](../../machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction.md) — Truncated PCA projects centered data orthogonally onto the top-k subspace to minimize reconstruction error.
