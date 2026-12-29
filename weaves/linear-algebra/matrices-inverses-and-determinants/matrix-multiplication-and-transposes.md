---
id: e6b46ffd-54ea-51d1-8b5e-99d1bc3091bb
slug: matrix-multiplication-and-transposes
title: Matrix multiplication and transposes
summary: Think of matrix multiplication like a two-stage assembly line where stage B transforms raw inputs
  and stage A transforms stage B's output into one combined machine AB, and think of the transpose like
  reflecting a...
extractiveSummary: Think of matrix multiplication like a two-stage assembly line where stage B transforms
  raw inputs and stage A transforms stage B's output into one combined machine AB, and think of the transpose
  like reflecting a...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - matrices-inverses-and-determinants
tags:
- distilled-summary
- linear-algebra
- mathematics
- matrices-inverses-and-determinants
- quarry-school
relationships:
  prerequisites: &id001
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu
  - machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Matrix multiplication and transposes

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Matrices, inverses, and determinants on [Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of matrix multiplication like a two-stage assembly line where stage B transforms raw inputs and stage A transforms stage B's output into one combined machine AB, and think of the transpose like reflecting a spreadsheet across its main diagonal so each cell at (i, j) moves to (j, i), turning rows into columns without reversing entry order. Formally, **matrix multiplication** combines an m × p matrix A and a p × n matrix B into an m × n product AB whose (i, j) entry is the dot product of row i of A with column j of B (equivalently, each column j of AB is A times column j of B). The **transpose** A^{T} swaps rows and columns and reverses product order: (AB)^{T} = B^{T}A^{T}.

## Core Rule

For A (m × p) and B (p × n), (AB)ᵢⱼ = ∑_{k=1}^{p} aᵢ_{k}b_{k}ⱼ. Matrix multiplication is associative ((AB)C = A(BC)) and distributive, with identities satisfying AI_{p} = I_{m}A = A, but not commutative (AB ≠ BA in general). Transposes satisfy (A^{T})^{T} = A, (A + B)^{T} = A^{T} + B^{T} whenever A and B have the same dimensions, and (AB)^{T} = B^{T}A^{T} whenever AB is defined. A square matrix with A^{T} = A is symmetric.

## Key Steps

1. Check shapes first: A (m × p) times B (p × n) requires matching inner dimensions p and produces an m × n matrix.
2. Compute entry (i, j) of AB as the dot product of row i of A with column j of B.
3. Or view Ax as a linear combination of the p columns of A weighted by x: Ax = x₁a₁ + ... + x_{p}a_{p}, and apply that to each of the n columns of B.
4. Never commute two matrices unless you verify AB = BA explicitly.
5. To transpose a product AB, transpose each factor and reverse the order to B^{T}A^{T}.

## Watch Out

Assuming AB = BA or (AB)^{T} = A^{T}B^{T}. Both fail in general: matrix products do not commute, and transposing a product always reverses the factor order to B^{T}A^{T}.

## Diagrams

![Product AB (2 × 2). Columns: c₁, c₂. Row 1: 2, 7. Row 2: 3, -6](./assets/diagrams/matrix-multiplication-and-transposes-picture-1.svg)

## Connections

- **Interactive lesson:** [Matrix multiplication and transposes on Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes.md)
- **Next in unit:** [Matrix inverses and LU factorization](./inverses-elementary-matrices-and-lu.md)
- **Builds on:** [Dot products, norms, and angles](../../linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md) — Computing each entry (AB)ᵢⱼ as the dot product of row i of A and column j of B
- **Comes back in:** [Matrix inverses and LU factorization](../../linear-algebra/matrices-inverses-and-determinants/inverses-elementary-matrices-and-lu.md) — Encoding elementary row operations as left-multiplied elementary matrices EA
- **Comes back in:** [MLPs and nonlinear activations](../../machine-learning/neural-networks-and-responsible-ml/mlps-activations-and-forward-pass.md) — Each batched MLP forward pass multiplies activation matrices by layer weight matrices with tracked shapes.
