---
id: b6aa3dda-d08a-52bf-a842-cc7771312598
slug: diagonalization-powers-and-markov
title: Diagonalization and Markov chains
summary: Think of translating a tangled multi-gear machine into separate independent dials where each
  dial turns at its own pure rate.
extractiveSummary: Think of translating a tangled multi-gear machine into separate independent dials where
  each dial turns at its own pure rate.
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
  - linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem
  - linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Diagonalization and Markov chains

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Eigenvalues, diagonalization, and SVD on [Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of translating a tangled multi-gear machine into separate independent dials where each dial turns at its own pure rate. An n × n matrix A is **diagonalizable** when it has n linearly independent eigenvectors, allowing the factorization **A = SDS⁻¹** where S holds the eigenvectors and D is diagonal with their eigenvalues. Diagonalization turns matrix powers into **A^{k} = SD^{k}S⁻¹**, unlocking closed-form evolution for discrete dynamical systems u_{k} = A^{k}u₀ and steady-state distributions of **Markov chains**.

## Core Rule

Over a chosen scalar field (real or complex), an n × n matrix A is diagonalizable (A = SDS⁻¹) if and only if det(A − λI) splits into linear factors over that field and, for every eigenvalue λ, its geometric multiplicity GM = dim N(A − λI) equals its algebraic multiplicity AM (its multiplicity as a root of det(A − λI) = 0); always 1 ≤ GM ≤ AM. Having n distinct eigenvalues in the field is sufficient (not necessary) for diagonalizability. If det(A − λI) does not split over the chosen field (for example, a 90° rotation fails to split over ℝ, though it diagonalizes over ℂ with eigenvalues i and −i) or GM < AM for any eigenvalue, A is not diagonalizable over that field. For a column-stochastic Markov matrix M (entries ≥ 0, each column sums to 1), λ = 1 is an eigenvalue and every other eigenvalue satisfies |λ| ≤ 1 (where the modulus of a complex number a + bi is |a + bi| = √{a² + b²}); when every entry of M is strictly positive, probability vectors M^{k}u₀ converge to a unique steady state q (Mq = q, q ≥ 0, ∑ qᵢ = 1) and M^{k} → q1^{T}, where 1^{T} = [1, ..., 1] is the row vector of n ones (whereas general Markov matrices such as [0, 1; 1, 0] can oscillate without converging).

## Key Steps

1. Find all eigenvalues λᵢ of A and record each algebraic multiplicity AM.
2. Find a basis of each eigenspace N(A − λᵢI) and count its dimension GM.
3. If the total count of independent eigenvectors equals n, place them as columns of S and put their matching eigenvalues in the exact same order on the diagonal of D.
4. Compute A^{k} = SD^{k}S⁻¹ (or expand u₀ = Sc and write u_{k} = ∑ cᵢλᵢ^{k}vᵢ).
5. For a Markov chain M, solve (M − I)q = 0 for a nonnegative eigenvector q ≥ 0 and rescale so the entries of q sum to 1 (normalization alone is not enough, since for M = I₂ the vector ⟨2, −1⟩ satisfies Mq = q and sums to 1 without being nonnegative).

## Watch Out

Scrambling the column order of S relative to the diagonal order of D, or assuming that invertibility guarantees diagonalizability. Column j of S must always be an eigenvector for diagonal entry dⱼⱼ of D.

## Diagrams

![Markov chain converging to steady state](./assets/diagrams/diagonalization-powers-and-markov-picture-1.svg)

## Connections

- **Interactive lesson:** [Diagonalization and Markov chains on Quarry School](https://quarry.school/courses/linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov.md)
- **Previous in unit:** [Eigenvalues and eigenvectors](./eigenvalues-and-eigenvectors.md)
- **Next in unit:** [Symmetric matrices and positive tests](./symmetric-matrices-and-spectral-theorem.md)
- **Builds on:** [Eigenvalues and eigenvectors](../../linear-algebra/eigenvalues-diagonalization-and-svd/eigenvalues-and-eigenvectors.md) — Finding eigenvalues from det(A − λI) = 0 and eigenspace bases of N(A − λI), with algebraic and geometric multiplicities, to supply D and S
- **Comes back in:** [Symmetric matrices and positive tests](../../linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md) — Specializing A = SDS⁻¹ to orthogonal diagonalization A = QDQ^{T} for real symmetric matrices
- **Comes back in:** [Change of basis and similarity](../../linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity.md) — Viewing diagonalization A = SDS⁻¹ as similarity between A and diagonal D via eigenbasis S
