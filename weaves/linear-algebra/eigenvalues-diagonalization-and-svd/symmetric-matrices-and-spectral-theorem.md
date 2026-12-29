---
id: 2506aa1c-b0e1-5fdd-95cb-c071f42022e5
slug: symmetric-matrices-and-spectral-theorem
title: Symmetric matrices and positive tests
summary: 'Think of a smooth mixing bowl curving upward in every direction from its lowest point at the
  bottom: stepping away from the center in any compass direction strictly raises the bowl''s height.'
extractiveSummary: 'Think of a smooth mixing bowl curving upward in every direction from its lowest point
  at the bottom: stepping away from the center in any compass direction strictly raises the bowl''s height.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - eigenvalues-diagonalization-and-svd
tags:
- distilled-summary
- eigenvalues-diagonalization-and-svd
- linear-algebra
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization
  - linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca
  - linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products
  - linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Symmetric matrices and positive tests

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Eigenvalues, diagonalization, and SVD on [Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a smooth mixing bowl curving upward in every direction from its lowest point at the bottom: stepping away from the center in any compass direction strictly raises the bowl's height. The **Spectral Theorem** guarantees that every real **symmetric matrix** (A = A^{T}) has exclusively real eigenvalues and a complete orthonormal basis of eigenvectors, factoring as **A = QDQ^{T}**. A real symmetric n × n matrix is **positive definite** when its quadratic energy x^{T}Ax > 0 for every nonzero x, which we test below using three equivalent checks on its eigenvalues, its elimination pivots, or the determinants of its top-left square submatrices.

## Core Rule

Spectral Theorem: real n × n matrix A is symmetric (A = A^{T}) if and only if A = QDQ^{T} = ∑_{i=1}^{n} λᵢ qᵢqᵢ^{T} for real diagonal D and real orthogonal Q (Q^{T}Q = I); eigenvectors from distinct eigenvalues are automatically orthogonal, and an orthonormal basis can be chosen within any repeated eigenspace. Symmetric matrix A is positive definite (PD) iff any of these five equivalent tests holds: (1) x^{T}Ax > 0 for all x ≠ 0, (2) all eigenvalues λᵢ > 0, (3) all n pivots of elimination (without row swaps) are > 0, (4) all n upper-left leading principal minors det(A_{k}) > 0, or (5) A = R^{T}R for some matrix R with independent columns. For positive semidefinite (PSD), replacing > 0 with ≥ 0 works for the quadratic-form test (x^{T}Ax ≥ 0 for all x) and the eigenvalue test (all λᵢ ≥ 0), whereas the determinant test requires all principal minors to be ≥ 0 (each principal minor is the determinant of a principal submatrix formed by keeping the same index set for rows and columns, and all those determinants must be ≥ 0), not in general only the upper-left leading principal minors (although nonnegative leading principal minors suffice for a 1 × 1 matrix, and strictly positive leading principal minors guarantee PD and hence PSD, a 2 × 2 matrix like diag(0, −1) has leading principal minors 0 and 0 yet is not PSD because its bottom-right principal minor is −1 < 0); likewise, the factorization test becomes A = R^{T}R with possibly dependent columns, and ordinary elimination without row swaps can hit a zero pivot.

## Key Steps

1. Verify A^{T} = A first before applying the Spectral Theorem (which requires symmetry). For positive-definiteness tests of the quadratic form x^{T}Ax, a real nonsymmetric matrix satisfies x^{T}Ax = x^{T}((A + A^{T})/2)x, so the symmetric positive-definiteness tests apply directly to A when A = A^{T} and otherwise to its symmetric part (A + A^{T})/2.
2. Find all eigenvalues λᵢ (guaranteed real) and bases for each eigenspace of A when A is symmetric, or of its symmetric part (A + A^{T})/2 when testing the quadratic form x^{T}Ax of a real nonsymmetric matrix.
3. Normalize eigenvectors from distinct eigenspaces (they are already orthogonal); if an eigenvalue repeats, apply Gram-Schmidt inside its eigenspace.
4. Stack the orthonormal eigenvectors into Q so A = QDQ^{T} when A is symmetric (or (A + A^{T})/2 = QDQ^{T} on the nonsymmetric quadratic-form branch).
5. To test positive definiteness quickly by hand, let S = A when A is symmetric or S = (A + A^{T})/2 when testing x^{T}Ax for a real nonsymmetric matrix, and check all upper-left determinants det(S₁), det(S₂), ..., det(Sₙ) > 0 (or check all elimination pivots of S without row swaps > 0).

## Watch Out

Checking only that all entries of A (or all diagonal entries of A) are positive to claim positive definiteness. Matrix [1, 3; 3, 1] has all positive entries yet det = −8 < 0 and eigenvalue −2, making it indefinite.

## Diagrams

![v₁ λ=5 from (0, 0) to (1, 1). v₂ λ=1 from (0, 0) to (−1, 1).](./assets/diagrams/symmetric-matrices-and-spectral-theorem-picture-1.svg)

![Symmetric A = \[3, 2; 2, 3\] has perpendicular eigenvectors v₁ = ⟨1, 1⟩ (λ = 5) and v₂ = ⟨−1, 1⟩ (λ = 1) with v₁ · v₂ = 0, scaling along unit directions q₁ = v₁ / √2 and q₂ = v₂ / √2.](./assets/diagrams/symmetric-matrices-and-spectral-theorem-picture-2.svg)

![Symmetric A = \[3, 2; 2, 3\] has perpendicular eigenvectors v₁ = ⟨1, 1⟩ (λ = 5) and v₂ = ⟨−1, 1⟩ (λ = 1) with v₁ · v₂ = 0, scaling along unit directions q₁ = v₁ / √2 and q₂ = v₂ / √2.](./assets/diagrams/symmetric-matrices-and-spectral-theorem-picture-3.svg)

## Connections

- **Interactive lesson:** [Symmetric matrices and positive tests on Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md)
- **Previous in unit:** [Diagonalization and Markov chains](./diagonalization-powers-and-markov.md)
- **Next in unit:** [Singular value decomposition and PCA](./singular-value-decomposition-and-pca.md)
- **Builds on:** [Gram-Schmidt and QR factorization](../../linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization.md) — Forming an orthogonal eigenvector matrix Q satisfying Q⁻¹ = Q^{T}
- **Builds on:** [Diagonalization and Markov chains](../../linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov.md) — Specializing A = SDS⁻¹ to orthogonal diagonalization A = QDQ^{T} for real symmetric matrices
- **Comes back in:** [Singular value decomposition and PCA](../../linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca.md) — Applying the Spectral Theorem to symmetric positive semidefinite A^{T}A to build V and σᵢ
- **Comes back in:** [Complex spaces and inner products](../../linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products.md) — Extending symmetric and orthogonal matrices to Hermitian and unitary matrices over Cⁿ
- **Comes back in:** [Graph incidence and network matrices](../../linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices.md) — Analyzing the symmetric positive semidefinite graph Laplacian L = A^{T}A and its nonnegative eigenvalues
