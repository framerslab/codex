---
id: 4eb394e3-afee-59bd-9996-421bf62ad971
slug: four-fundamental-subspaces-and-rank-nullity
title: Four subspaces and rank-nullity
summary: 'Think of an m × n matrix A of rank r as a factory with n input channels and m output measurements:
  r independent input directions carry signal cleanly to the output floor, n − r input directions vanish
  to zero, r...'
extractiveSummary: 'Think of an m × n matrix A of rank r as a factory with n input channels and m output
  measurements: r independent input directions carry signal cleanly to the output floor, n − r input directions
  vanish to zero, r...'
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
  - linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension
  - linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices
  - linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections
  - linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Four subspaces and rank-nullity

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vector spaces and transformations on [Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of an m × n matrix A of rank r as a factory with n input channels and m output measurements: r independent input directions carry signal cleanly to the output floor, n − r input directions vanish to zero, r directions span the reachable outputs, and m − r output directions sit perpendicular to everything the factory can produce. Those four pieces are the **four fundamental subspaces**: the **row space** C(A^{T}) (dimension r) and **nullspace** N(A) (dimension n − r) inside ℝⁿ, and the **column space** C(A) (dimension r) and **left nullspace** N(A^{T}) (dimension m − r) inside ℝ^{m}. The **Rank-Nullity Theorem** locks the input side together: rank(A) + nullity(A) = n.

## Core Rule

For any m × n matrix A with RREF R and rank r: (1) dim C(A) = r (basis: pivot columns of original A). (2) dim C(A^{T}) = r (basis: nonzero rows of R). (3) dim N(A) = n − r (basis: special solutions of Rx = 0 from the n − r free columns). (4) dim N(A^{T}) = m − r (basis: a basis of solutions to A^{T}y = 0, or the transposes of the bottom m − r rows of the invertible row-operation matrix E reducing [A | I_{m}] to [R | E]; the zero rows of EA = R put those m − r transposed rows in N(A^{T}), and invertibility of E ensures they are linearly independent and hence form a basis). Rank-Nullity Theorem: dim C(A^{T}) + dim N(A) = r + (n − r) = n, and dim C(A) + dim N(A^{T}) = r + (m − r) = m.

## Key Steps

1. Form [A | I_{m}] and row-reduce the A block to RREF R while applying the same row operations to I_{m} to build E, stopping once A reaches R without using pivots in the right block; count pivots r = rank(A).
2. Read a basis of C(A) from the r pivot columns of original A.
3. Read a basis of C(A^{T}) from the r nonzero rows of R.
4. Read a basis of N(A) by setting each of the n − r free variables to 1 (and others to 0) in Rx = 0.
5. Read the m − r rows of E corresponding to zero rows of R and transpose each such row into a column vector y to form a basis of N(A^{T}) (since y^{T}A = 0 ⇔ A^{T}y = 0).

## Watch Out

Swapping m and n in the Rank-Nullity Theorem and writing rank(A) + nullity(A) = m. Nullspace N(A) lives in ℝⁿ (column count n), so rank(A) + dim N(A) = n, while rank(A) + dim N(A^{T}) = m.

## Diagrams

![Four fundamental subspaces of an m x n matrix A](./assets/diagrams/four-fundamental-subspaces-and-rank-nullity-picture-1.svg)

## Connections

- **Interactive lesson:** [Four subspaces and rank-nullity on Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md)
- **Previous in unit:** [Independence, basis, and dimension](./linear-independence-basis-and-dimension.md)
- **Next in unit:** [Linear transformations and matrices](./linear-transformations-and-matrices.md)
- **Builds on:** [Independence, basis, and dimension](../../linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md) — Counting basis vectors to determine the dimension of each fundamental subspace
- **Builds on:** [Rank, free variables, and solutions](../../linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md) — Linking pivot count r and free-variable count n − r through the Rank-Nullity Theorem
- **Comes back in:** [Linear transformations and matrices](../../linear-algebra/vector-spaces-and-transformations/linear-transformations-and-matrices.md) — Connecting a linear map's kernel and range directly to N(A) and C(A)
- **Comes back in:** [Orthogonal subspaces and projections](../../linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md) — Placing the projection error e = b − p in the left nullspace N(A^{T}) orthogonal to C(A)
- **Comes back in:** [Graph incidence and network matrices](../../linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices.md) — Interpreting N(A), C(A^{T}), and N(A^{T}) of an incidence matrix as potentials, spanning trees, and loops
