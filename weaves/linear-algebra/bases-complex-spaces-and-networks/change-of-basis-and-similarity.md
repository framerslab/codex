---
id: c79b2c2b-f4ca-56f3-a0fe-81b86c1d2167
slug: change-of-basis-and-similarity
title: Change of basis and similarity
summary: 'Describing a linear transformation in a new basis is like translating a novel into another language:
  the coordinate numbers and matrix entries generally change (though some vectors or matrices, such as
  P⁻¹IP = I, keep...'
extractiveSummary: 'Describing a linear transformation in a new basis is like translating a novel into
  another language: the coordinate numbers and matrix entries generally change (though some vectors or
  matrices, such as P⁻¹IP = I, keep...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - bases-complex-spaces-and-networks
tags:
- bases-complex-spaces-and-networks
- distilled-summary
- linear-algebra
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension
  - linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Change of basis and similarity

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Bases, complex spaces, and networks on [Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Describing a linear transformation in a new basis is like translating a novel into another language: the coordinate numbers and matrix entries generally change (though some vectors or matrices, such as P⁻¹IP = I, keep the same numbers) while the underlying transformation stays identical. Forming the invertible **change-of-basis matrix** P = [b₁ ... bₙ] from basis B = {b₁, ..., bₙ} converts coordinates via v = P[v]_{B} and rewrites any linear operator's matrix A as the **similar matrix** **[T]_{B} = P⁻¹AP**, preserving rank, determinant, trace, and eigenvalues.

## Core Rule

Let B = {b₁, ..., bₙ} be a basis of ℝⁿ and P = [b₁ ... bₙ]. Then v = P[v]_{B} and [v]_{B} = P⁻¹v. If linear operator T has standard matrix A (T(v) = Av), its matrix relative to basis B satisfies [T(v)]_{B} = [T]_{B}[v]_{B} with [T]_{B} = P⁻¹AP (column j of [T]_{B} is [T(bⱼ)]_{B}). Two n × n matrices A and M are similar if M = P⁻¹AP for some invertible P; similar matrices share identical rank, determinant, trace, characteristic polynomial, and eigenvalues (with matching algebraic and geometric multiplicities).

## Key Steps

1. Assemble the basis vectors of B as columns of the change-of-basis matrix P = [b₁ ... bₙ].
2. Find [v]_{B} = P⁻¹v (or solve P[v]_{B} = v by row reduction) to read any vector in B-coordinates.
3. Compute the operator matrix in basis B either via [T]_{B} = P⁻¹AP or column by column as [T(bⱼ)]_{B}.
4. Verify similarity invariants: check tr([T]_{B}) = tr(A) and det([T]_{B}) = det(A).
5. To change directly from basis B to another basis C, use [v]_{C} = P_{C}⁻¹ P_{B} [v]_{B}.

## Watch Out

Reversing P and P⁻¹ in [T]_{B} = P⁻¹AP and writing PAP⁻¹ instead. Remember P maps B-coordinates to standard coordinates (on the right, acting first on [v]_{B}), and P⁻¹ maps standard outputs back to B-coordinates (on the left, acting last).

## Diagrams

![Action of \[T\]_B = P^-1 A P](./assets/diagrams/change-of-basis-and-similarity-picture-1.svg)

## Connections

- **Interactive lesson:** [Change of basis and similarity on Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity.md)
- **Next in unit:** [Complex spaces and inner products](./complex-eigenvalues-and-inner-products.md)
- **Builds on:** [Independence, basis, and dimension](../../linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md) — Representing vectors by their unique coordinate vectors [v]_{B} in basis B
- **Builds on:** [Diagonalization and Markov chains](../../linear-algebra/eigenvalues-diagonalization-and-svd/diagonalization-powers-and-markov.md) — Viewing diagonalization A = SDS⁻¹ as similarity between A and diagonal D via eigenbasis S
