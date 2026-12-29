---
id: 68070c80-70a4-5ee2-9672-d79f22561981
slug: vector-spaces-and-subspaces
title: Vector spaces and subspaces
summary: 'A **vector space** V over ℝ is any collection of objects (vectors in ℝⁿ, polynomials, matrices,
  or functions) closed under addition and scalar multiplication and obeying eight defining axioms: addition
  is associative...'
extractiveSummary: 'A **vector space** V over ℝ is any collection of objects (vectors in ℝⁿ, polynomials,
  matrices, or functions) closed under addition and scalar multiplication and obeying eight defining axioms:
  addition is associative...'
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
  - linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Vector spaces and subspaces

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vector spaces and transformations on [Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **vector space** V over ℝ is any collection of objects (vectors in ℝⁿ, polynomials, matrices, or functions) closed under addition and scalar multiplication and obeying eight defining axioms: addition is associative and commutative with a zero vector 0 and additive inverses −v, and scalar multiplication satisfies c(u + v) = cu + cv, (c + d)u = cu + du, c(du) = (cd)u, and 1u = u. A subset W of V is a **subspace** when it contains 0 and stays closed under both addition and scalar multiplication. Every matrix creates two flagship subspaces: its **column space** C(A) and its **nullspace** N(A).

## Core Rule

Subspace Test: a subset W of a vector space V is a subspace if and only if (1) 0 ∈ W, (2) u + v ∈ W whenever u, v ∈ W, and (3) cu ∈ W whenever u ∈ W and c ∈ ℝ (equivalently, 0 ∈ W and cu + dv ∈ W for all u, v ∈ W and c, d ∈ ℝ). For an m × n matrix A, C(A) = {Ax : x ∈ ℝⁿ} is a subspace of ℝ^{m} and N(A) = {x ∈ ℝⁿ : Ax = 0} is a subspace of ℝⁿ.

## Key Steps

1. Check first whether the zero vector of V satisfies the defining rule of W; if not, stop immediately because W cannot be a subspace.
2. Take two arbitrary elements u, v ∈ W and verify that their sum u + v still satisfies W's rule.
3. Take an arbitrary element u ∈ W and any real scalar c ∈ ℝ (including negative scalars) and verify cu satisfies W's rule.
4. To show W is not a subspace, either show that 0 ∉ W or give one explicit numeric counterexample violating closure under addition or scalar multiplication.

## Watch Out

Assuming the union of two subspaces is a subspace. The union of the x-axis and y-axis in ℝ² contains ⟨1, 0⟩ and ⟨0, 1⟩, yet their sum ⟨1, 1⟩ lies on neither axis. (Intersections of subspaces are always subspaces; the union of two subspaces of the same vector space is a subspace if and only if one is contained in the other.)

## Diagrams

![The three-part subspace test](./assets/diagrams/vector-spaces-and-subspaces-picture-1.svg)

## Connections

- **Interactive lesson:** [Vector spaces and subspaces on Quarry School](https://quarry.school/courses/linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vector-spaces-and-transformations/vector-spaces-and-subspaces.md)
- **Next in unit:** [Independence, basis, and dimension](./linear-independence-basis-and-dimension.md)
- **Builds on:** [Rank, free variables, and solutions](../../linear-algebra/vectors-and-linear-systems/pivot-columns-rank-and-solution-sets.md) — Identifying the nullspace N(A) as the homogeneous solution subspace of Ax = 0
- **Comes back in:** [Independence, basis, and dimension](../../linear-algebra/vector-spaces-and-transformations/linear-independence-basis-and-dimension.md) — Recognizing the column space C(A) = {Ax : x ∈ ℝⁿ} as the subspace of ℝ^{m} spanned by A's columns, so a basis can be taken from A's pivot columns
