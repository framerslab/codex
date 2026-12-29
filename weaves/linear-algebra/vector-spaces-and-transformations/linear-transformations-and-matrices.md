---
id: 2023c4b1-6946-51f9-ac7c-692a71aef52d
slug: linear-transformations-and-matrices
title: Linear transformations and matrices
summary: 'A **linear transformation** T: ℝⁿ → ℝ^{m} satisfies T(u + v) = T(u) + T(v) and T(cu) = cT(u)
  for all vectors and scalars.'
extractiveSummary: 'A **linear transformation** T: ℝⁿ → ℝ^{m} satisfies T(u + v) = T(u) + T(v) and T(cu)
  = cT(u) for all vectors and scalars.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - vector-spaces-and-transformations
tags:
- distilled-summary
- linear-algebra
- mathematics
- quarry-school
- vector-spaces-and-transformations
relationships:
  prerequisites: &id001
  - linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Linear transformations and matrices

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vector spaces and transformations on [Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **linear transformation** T: ℝⁿ → ℝ^{m} satisfies T(u + v) = T(u) + T(v) and T(cu) = cT(u) for all vectors and scalars. Every linear map on ℝⁿ is uniquely encoded by its **standard matrix** A = [T(e₁) ... T(eₙ)] via T(x) = Ax, linking geometric motions (scaling, rotation, reflection, shear) to matrix algebra, composition to matrix products, **kernel** to N(A), and **range** to C(A).

## Core Rule

T: ℝⁿ → ℝ^{m} is linear if and only if T(cu + dv) = cT(u) + dT(v) for all u, v ∈ ℝⁿ and c, d ∈ ℝ (which forces T(0) = 0). Its unique standard matrix is A = [T(e₁) T(e₂) ... T(eₙ)]. T is one-to-one (injective) iff ker(T) = N(A) = {0} (rank = n), and onto (surjective) iff range(T) = C(A) = ℝ^{m} (rank = m). Composing T (matrix A) followed by S (matrix B) has standard matrix BA.

## Key Steps

1. To test whether a formula T is linear, check T(0) = 0 first, then verify T(u + v) = T(u) + T(v) and T(cu) = cT(u).
2. To build the standard matrix A of linear T: ℝⁿ → ℝ^{m}, evaluate T(e₁), T(e₂), ..., T(eₙ) and place them as the columns of A.
3. To compose two linear maps (apply T first, then S), multiply their matrices in right-to-left order: B · A.
4. Find ker(T) by solving Ax = 0 and range(T) by taking the column space C(A).
5. Test one-to-one via r = n (no free variables) and onto via r = m (pivot in every row).

## Watch Out

Multiplying composed transformations in left-to-right order (AB instead of BA) when T happens first and S happens second, or forgetting that T(x) = Ax + b with b ≠ 0 is affine rather than linear.

## Diagrams

![v from (0, 0) to (2, 1). Rv from (0, 0) to (−1, 2). Dashed guides: (2, 0) to (2, 1); (0, 1) to (2, 1); (−1, 0) to (−1, 2); (0, 2) to (−1, 2).](./assets/diagrams/linear-transformations-and-matrices-picture-1.svg)

## Connections

- **Interactive lesson:** [Linear transformations and matrices on Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices.md)
- **Previous in unit:** [Four subspaces and rank-nullity](./four-fundamental-subspaces-and-rank-nullity.md)
- **Builds on:** [Four subspaces and rank-nullity](../../linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md) — Connecting a linear map's kernel and range directly to N(A) and C(A)
