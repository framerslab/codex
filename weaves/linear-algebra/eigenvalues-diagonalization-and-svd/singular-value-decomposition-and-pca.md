---
id: 544c9d72-ac40-588b-a5cf-52a0dff6139b
slug: singular-value-decomposition-and-pca
title: Singular value decomposition and PCA
summary: 'Picture rebuilding a grayscale photograph by stacking simple single-pattern transparent sheets,
  ordered from strongest to weakest weight: keeping the top k sheets makes the remaining total sum of
  squared pixel errors...'
extractiveSummary: 'Picture rebuilding a grayscale photograph by stacking simple single-pattern transparent
  sheets, ordered from strongest to weakest weight: keeping the top k sheets makes the remaining total
  sum of squared pixel errors...'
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
  - linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem
  - linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Singular value decomposition and PCA

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Eigenvalues, diagonalization, and SVD on [Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture rebuilding a grayscale photograph by stacking simple single-pattern transparent sheets, ordered from strongest to weakest weight: keeping the top k sheets makes the remaining total sum of squared pixel errors as small as possible. **Singular Value Decomposition (SVD)** performs that exact breakdown for any real m × n matrix A (rectangular, non-symmetric, or singular), factoring it as **A = UΣV^{T}**: V^{T} aligns input vectors with perpendicular unit input axes, Σ scales each axis by its nonnegative **singular value** σ₁ ≥ σ₂ ≥ ... ≥ σ_{r} > 0 (sending any remaining axes to zero), and U maps those scaled axes onto perpendicular output axes. Below we use this decomposition to build optimal **low-rank approximations**, the **pseudoinverse** A⁺, and **Principal Component Analysis (PCA)**.

## Core Rule

Every real m × n matrix factors as A = UΣV^{T} with U ∈ ℝ^{m × m}, V ∈ ℝ^{n × n} orthogonal and Σ ∈ ℝ^{m × n} diagonal holding nonnegative singular values σ₁ ≥ ... ≥ σ_{p} ≥ 0 (where p = min(m, n), with r = rank(A) ≤ p positive values). The n eigenvalues λ₁ ≥ ... ≥ λₙ ≥ 0 of A^{T}A equal σ₁², ..., σ_{p}² padded with n − p zeros when n > m; the columns of V are eigenvectors of A^{T}A, uᵢ = Avᵢ / σᵢ for i ≤ r, and the pseudoinverse is A⁺ = VΣ⁺U^{T}. For a complex m × n matrix A, the SVD uses unitary matrices U and V with conjugate transpose V* to write A = UΣV* (where A* is the conjugate transpose formed by transposing A and taking the complex conjugate of every entry), and the singular values σᵢ = √{λᵢ} come from the nonnegative eigenvalues of A*A (using conjugate transpose A*). For real m × n matrices B, defining the Frobenius norm ||B||_{F} = √{∑_{i,j} b_{ij}²} (the square root of the sum of squared entries) and the matrix 2-norm ||B||₂ = max_{||x|| = 1} ||Bx|| (the maximum of ||Bx|| over unit vectors x), for any nonnegative integer k the rank-k truncation A_{k} = ∑_{i=1}^{min(k, r)} σᵢ uᵢ vᵢ^{T} (with A₀ = 0, summing through min(k, r) where r = rank(A) ≤ p = min(m, n)) minimizes both ||A − B||_{F} and ||A − B||₂ over all rank-at-most-k matrices B.

## Key Steps

1. Choose the smaller symmetric product: form A^{T}A (n × n) when m ≥ n (the V-first route), or AA^{T} (m × m) when m < n (the U-first route).
2. Orthogonally diagonalize that chosen product to get sorted eigenvalues λ₁ ≥ ... ≥ 0 and orthonormal eigenvectors: columns of V on the A^{T}A route, or columns of U on the AA^{T} route.
3. Take singular values σᵢ = √{λᵢ} for all positive eigenvalues λᵢ > 0 (i = 1, ..., r) and place them along the main diagonal of the m × n matrix Σ with zeros elsewhere (both routes share this step).
4. Recover the paired vectors on the other side: on the A^{T}A route compute uᵢ = Avᵢ / σᵢ for i = 1, ..., r and complete U with an orthonormal basis of N(A^{T}) if r < m; on the AA^{T} route compute vᵢ = A^{T}uᵢ / σᵢ for i = 1, ..., r and complete V with an orthonormal basis of N(A) if r < n.
5. Both routes rejoin here: verify orthogonality (U^{T}U = I_{m} and V^{T}V = I_{n}) along with UΣV^{T} = A and Avᵢ = σᵢuᵢ for every positive mode (aligning signs and any repeated singular subspaces), then form rank-k approximations A_{k} or the pseudoinverse A⁺ = VΣ⁺U^{T} by first building the n × m matrix Σ⁺ from Σ^{T} with each positive diagonal entry σᵢ replaced by 1/σᵢ and all zeros left as 0.

## Watch Out

Finding U from eigenvectors of AA^{T} and V from eigenvectors of A^{T}A independently without enforcing Avᵢ = σᵢuᵢ. Independently chosen eigenvectors can flip sign (±uᵢ) and, when a singular value repeats, can also differ by a rotation inside the repeated subspace, yielding the wrong matrix UΣV^{T}.

## Diagrams

![Energy captured by singular values](./assets/diagrams/singular-value-decomposition-and-pca-picture-1.svg)

## Connections

- **Interactive lesson:** [Singular value decomposition and PCA on Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca.md)
- **Previous in unit:** [Symmetric matrices and positive tests](./symmetric-matrices-and-spectral-theorem.md)
- **Builds on:** [Symmetric matrices and positive tests](../../linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md) — Applying the Spectral Theorem to symmetric positive semidefinite A^{T}A to build V and σᵢ
- **Builds on:** [Least squares and normal equations](../../linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md) — Solving the normal equations A^{T}Ax̂ = A^{T}b to confirm that the pseudoinverse solution A⁺b minimizes ||Ax − b||₂
- **Comes back in:** [PCA, SVD, and embeddings](../../machine-learning/unsupervised-learning-and-embeddings/pca-svd-and-dimensionality-reduction.md) — PCA computes orthogonal principal axes and variance explained directly from the SVD of the centered matrix.
