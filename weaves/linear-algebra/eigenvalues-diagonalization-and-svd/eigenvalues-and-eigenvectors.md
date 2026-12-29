---
id: 195df7d0-f1f6-5bda-9764-da642e1c0477
slug: eigenvalues-and-eigenvectors
title: Eigenvalues and eigenvectors
summary: 'Think of a spinning globe: every point sweeps around in circles except points on the North-South
  rotation axis, which stay on their own line.'
extractiveSummary: 'Think of a spinning globe: every point sweeps around in circles except points on the
  North-South rotation axis, which stay on their own line.'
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
  - linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Eigenvalues and eigenvectors

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Eigenvalues, diagonalization, and SVD on [Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a spinning globe: every point sweeps around in circles except points on the North-South rotation axis, which stay on their own line. For a square n × n matrix A, a nonzero vector v is an **eigenvector** with **eigenvalue** λ when Av = λv, meaning A scales v along its own line (stretching, shrinking, reversing, or collapsing it to zero) without turning it off that line. Solving the **characteristic equation** det(A − λI) = 0 finds all eigenvalues, and the nullspace N(A − λI) forms the corresponding **eigenspace** (containing the eigenvectors together with 0).

## Core Rule

det(A − λI) = 0 finds eigenvalues; for each λ, solve (A − λI)v = 0 for nonzero eigenvectors; the algebraic multiplicity of λ is the number of times λ occurs as a root of det(A − λI) (for example, (λ − 3)² = 0 has λ = 3 with algebraic multiplicity 2), while its geometric multiplicity is dim N(A − λI). Over the full complex spectrum counted with algebraic multiplicity, Σ λᵢ = tr(A) and Π λᵢ = det(A) (for example, the real 90° rotation [0, −1; 1, 0] has no real eigenvalues, yet its complex eigenvalues i and −i satisfy i + (−i) = 0 = tr(A) and i(−i) = 1 = det(A)).

## Key Steps

1. Form A − λI by subtracting λ from every main-diagonal entry of A.
2. Expand det(A − λI) = 0 (for 2 × 2, use λ² − tr(A)λ + det(A) = 0 directly) and solve for all roots λᵢ. For a real matrix (so the characteristic polynomial has real coefficients), whenever a quadratic discriminant is negative (say −d with d > 0), use the imaginary unit i (where i² = −1) and take √{−d} = i√{d} to obtain a complex conjugate pair of eigenvalues (finding complex eigenvectors uses the same elimination on A − λI with complex arithmetic: for the 90° rotation at λ = i, [−i, −1; 1, −i]x = 0 has first equation −ix₁ − x₂ = 0 ⇒ x₂ = −ix₁, which satisfies the second equation x₁ − i(−ix₁) = x₁ + i²x₁ = x₁ − x₁ = 0, giving x = ⟨1, −i⟩).
3. Verify ∑ λᵢ = tr(A) and ∏ λᵢ = det(A) over the full complex spectrum counted with algebraic multiplicity (for instance, a real 90° rotation has complex eigenvalues i and −i whose sum is 0 and product is 1).
4. For each distinct eigenvalue λ, substitute it into A − λI and find a basis of the nullspace N(A − λI).
5. Check each computed basis eigenvector directly by multiplying Av and confirming it equals λv (by linearity, checking every basis vector verifies the entire eigenspace).

## Watch Out

Row-reducing A to U and reading U's diagonal pivots as the eigenvalues of A. Elementary row operations preserve solutions of Ax = 0, not eigenvalues. (For instance, [0, 1; 1, 0] has eigenvalues +1 and −1, whereas swapping its rows produces I₂ with eigenvalues +1 and +1.)

## Diagrams

![v₁ from (0, 0) to (2, 1). Av₁ from (0, 0) to (10, 5). v₂ from (0, 0) to (1, −1). Av₂ from (0, 0) to (2, −2).](./assets/diagrams/eigenvalues-and-eigenvectors-picture-1.svg)

## Connections

- **Interactive lesson:** [Eigenvalues and eigenvectors on Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors.md)
- **Next in unit:** [Diagonalization and Markov chains](./diagonalization-powers-and-markov.md)
- **Builds on:** [Determinants as signed volume](../../linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations.md) — Using the determinant singularity test det(A − λI) = 0 to find eigenvalues
- **Comes back in:** [Diagonalization and Markov chains](../../linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov.md) — Finding eigenvalues from det(A − λI) = 0 and eigenspace bases of N(A − λI), with algebraic and geometric multiplicities, to supply D and S
