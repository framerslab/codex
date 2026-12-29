---
id: 20470234-594b-5e8f-901c-baceeb4ae3e9
slug: linear-independence-basis-and-dimension
title: Independence, basis, and dimension
summary: Vectors v₁, ..., v_{k} are **linearly independent** when no vector can be built from the others,
  meaning c₁v₁ + ...
extractiveSummary: Vectors v₁, ..., v_{k} are **linearly independent** when no vector can be built from
  the others, meaning c₁v₁ + ...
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
  - linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces
  - linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity
  - linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Independence, basis, and dimension

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vector spaces and transformations on [Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Vectors v₁, ..., v_{k} are **linearly independent** when no vector can be built from the others, meaning c₁v₁ + ... + c_{k}v_{k} = 0 holds only for c₁ = ... = c_{k} = 0. A **basis** of a vector space V is a linearly independent set that spans V; fixing an **ordered basis** B = (b₁, ..., bₙ) gives every vector in V one unique **coordinate vector** [v]_{B}. Every basis of V contains the same number of vectors, defining its **dimension** dim(V).

## Core Rule

For vectors v₁, ..., v_{k} in ℝⁿ (or after expressing polynomials, matrices, or other vectors as coordinate columns in a common ordered basis), place those coordinate vectors as columns of matrix A: they are linearly independent if and only if Ax = 0 has only x = 0 (every column of A is a pivot column, r = k). A basis of V is a set that is both independent and spanning. In an n-dimensional space V: any independent set has ≤ n vectors, any spanning set has ≥ n vectors, and any set of exactly n vectors is a basis if it is either independent or spanning. The pivot columns of the original matrix A form a basis for C(A).

## Key Steps

1. To test linear independence of v₁, ..., v_{k}, first express them as coordinate vectors in a common ordered basis if they are not already in ℝⁿ, assemble A = [v₁ ... v_{k}], and row-reduce to echelon form.
2. If every column has a pivot (zero free variables), the vectors are linearly independent; if any column lacks a pivot, they are linearly dependent.
3. To extract a basis for span{v₁, ..., v_{k}}, keep the original objects vⱼ at the pivot column indices (or, for vectors already in ℝⁿ, the pivot columns of original A, never the reduced columns).
4. Count the basis vectors to read dim(C(A)) = rank(A).
5. To find the coordinate vector [v]_{B} in ordered basis B = (b₁, ..., bₙ), solve c₁b₁ + ... + cₙbₙ = v for ⟨c₁, ..., cₙ⟩.

## Watch Out

Taking the pivot columns of the reduced matrix R instead of the original matrix A as a basis for C(A). Row operations can change the column space (for example, turning ⟨1, 2, 1⟩ into ⟨1, 0, 0⟩, which may not lie in C(A), even though an invertible square matrix keeps column space ℝⁿ).

## Diagrams

![b₁ from (0, 0) to (2, 1). b₂ from (0, 0) to (1, 2). v from (0, 0) to (5, 4). Dashed guides: (0, 0) to (4, 2); (4, 2) to (5, 4).](./assets/diagrams/linear-independence-basis-and-dimension-picture-1.svg)

## Connections

- **Interactive lesson:** [Independence, basis, and dimension on Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md)
- **Previous in unit:** [Vector spaces and subspaces](./vector-spaces-and-subspaces.md)
- **Next in unit:** [Four subspaces and rank-nullity](./four-fundamental-subspaces-and-rank-nullity.md)
- **Builds on:** [Vector spaces and subspaces](../../linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces.md) — Recognizing the column space C(A) = {Ax : x ∈ ℝⁿ} as the subspace of ℝ^{m} spanned by A's columns, so a basis can be taken from A's pivot columns
- **Builds on:** [Rank, free variables, and solutions](../../linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md) — Testing linear independence by checking whether every column holds a pivot with zero free variables
- **Comes back in:** [Four subspaces and rank-nullity](../../linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md) — Counting basis vectors to determine the dimension of each fundamental subspace
- **Comes back in:** [Change of basis and similarity](../../linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity.md) — Representing vectors by their unique coordinate vectors [v]_{B} in basis B
