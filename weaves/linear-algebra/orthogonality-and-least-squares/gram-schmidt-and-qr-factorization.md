---
id: 63b44558-6203-5ddc-8979-f220616639d8
slug: gram-schmidt-and-qr-factorization
title: Gram-Schmidt and QR factorization
summary: 'Imagine splitting an aircraft''s wind vector into a tailwind along the flight path and a crosswind
  at right angles to it: subtracting the tailwind component leaves only the perpendicular crosswind.'
extractiveSummary: 'Imagine splitting an aircraft''s wind vector into a tailwind along the flight path
  and a crosswind at right angles to it: subtracting the tailwind component leaves only the perpendicular
  crosswind.'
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
  - linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression
  - linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Gram-Schmidt and QR factorization

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Orthogonality and least squares on [Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine splitting an aircraft's wind vector into a tailwind along the flight path and a crosswind at right angles to it: subtracting the tailwind component leaves only the perpendicular crosswind. Extending that idea to vectors in ℝⁿ gives an **orthonormal basis** {q₁, ..., qₙ} of unit vectors meeting at exact right angles (Q^{T}Q = I), turning projections into P = QQ^{T} and square inverses into Q⁻¹ = Q^{T}. The **Gram-Schmidt process** converts any independent columns {a₁, ..., aₙ} into orthonormal {q₁, ..., qₙ} by subtracting each vector's components along prior directions and scaling the perpendicular remainder to unit length, yielding **QR factorization** A = QR with upper-triangular R = Q^{T}A.

## Core Rule

Columns q₁, ..., qₙ of Q are orthonormal iff Q^{T}Q = Iₙ. When Q is square (an orthogonal matrix), Q⁻¹ = Q^{T}, ||Qx|| = ||x||, and (Qx) · (Qy) = x · y. Given linearly independent input columns a₁, ..., aₙ, set A₁ = a₁ ≠ 0, q₁ = A₁ / ||A₁||, and for each k ≥ 2 set A_{k} = a_{k} − ∑_{j=1}^{k−1} (qⱼ^{T}a_{k})qⱼ and q_{k} = A_{k} / ||A_{k}||. Every orthogonal remainder A_{k} is guaranteed to be nonzero: if A_{k} = 0, then a_{k} would equal the linear combination ∑_{j=1}^{k−1} (qⱼ^{T}a_{k})qⱼ of q₁, ..., q_{k−1} and therefore lie in span{a₁, ..., a_{k−1}} (since span{q₁, ..., q_{k−1}} = span{a₁, ..., a_{k−1}}), contradicting linear independence. Writing each a_{k} in terms of q₁, ..., q_{k} yields the thin factorization A = QR where R = Q^{T}A is square, invertible, and upper triangular with positive diagonal entries r_{kk} = ||A_{k}|| > 0.

## Key Steps

1. Set A₁ = a₁ and normalize q₁ = A₁ / ||A₁||.
2. For step k = 2, 3, ..., subtract from a_{k} its projection onto each already-found qⱼ: A_{k} = a_{k} − (q₁ · a_{k})q₁ − ... − (q_{k−1} · a_{k})q_{k−1}.
3. Check that A_{k} dots to 0 with every earlier qⱼ before normalizing q_{k} = A_{k} / ||A_{k}||.
4. Assemble Q = [q₁ ... qₙ] and compute upper-triangular R = Q^{T}A (whose entries above and on the diagonal are rᵢⱼ = qᵢ · aⱼ, with 0 below).
5. Verify Q^{T}Q = I and QR = A.

## Watch Out

Forgetting to normalize qⱼ before using the simplified formula (qⱼ · a_{k})qⱼ. If you use unnormalized orthogonal vectors Aⱼ instead of unit vectors qⱼ, you must divide by Aⱼ · Aⱼ: [[Aⱼ · a_{k}|Aⱼ · Aⱼ]] Aⱼ.

## Diagrams

![A calculation drawn in stages](./assets/diagrams/gram-schmidt-and-qr-factorization-picture-1.svg)

## Connections

- **Interactive lesson:** [Gram-Schmidt and QR factorization on Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization.md)
- **Previous in unit:** [Orthogonal subspaces and projections](./orthogonal-subspaces-and-projections.md)
- **Next in unit:** [Least squares and normal equations](./least-squares-and-linear-regression.md)
- **Builds on:** [Orthogonal subspaces and projections](../../linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md) — Subtracting orthogonal projections onto prior basis vectors at every step of Gram-Schmidt
- **Comes back in:** [Least squares and normal equations](../../linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md) — Solving least squares cleanly as Rx̂ = Q^{T}b via thin QR factorization
- **Comes back in:** [Symmetric matrices and positive tests](../../linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md) — Forming an orthogonal eigenvector matrix Q satisfying Q⁻¹ = Q^{T}
