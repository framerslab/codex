---
id: 6775ddec-48ea-5988-80cb-78c22f644a2f
slug: least-squares-and-linear-regression
title: Least squares and normal equations
summary: Picture attaching identical ideal vertical springs from every scattered data point to a straight
  line, each exerting zero force when the line passes through the point and pulling or pushing proportionally
  to the signed...
extractiveSummary: Picture attaching identical ideal vertical springs from every scattered data point
  to a straight line, each exerting zero force when the line passes through the point and pulling or pushing
  proportionally to the signed...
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
  - linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Least squares and normal equations

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Orthogonality and least squares on [Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture attaching identical ideal vertical springs from every scattered data point to a straight line, each exerting zero force when the line passes through the point and pulling or pushing proportionally to the signed vertical gap: the height of the line at each input is the fitted value, the vertical gap between data and line is the residual, and because each spring stores energy proportional to the square of its stretch, the line settles where the sum of squared residuals is minimized. In linear algebra, when an overdetermined system Ax = b has more equations than unknowns and no exact solution, the **least-squares** solution x̂ produces fitted values Ax̂ and residuals e = b − Ax̂ that minimize the sum of squared errors ||b − Ax||². Geometrically, Ax̂ is the orthogonal projection of b onto C(A), so x̂ solves the **normal equations** A^{T}Ax̂ = A^{T}b. Applied to data pairs (tᵢ, yᵢ), this matrix equation produces **linear regression** best-fit lines and curves.

## Core Rule

For an m × n matrix A with linearly independent columns and target vector b ∈ ℝ^{m}: the unique minimizer x̂ of E(x) = ||b − Ax||² = ∑_{i=1}^{m} (bᵢ − (Ax)ᵢ)² satisfies the normal equations A^{T}Ax̂ = A^{T}b (equivalently Rx̂ = Q^{T}b for the reduced thin QR factorization A = QR with square invertible R; for a full QR factorization, where Q is m × m orthogonal and R is m × n with an upper-triangular n × n leading block above m − n zero rows, use the first n rows of R and the first n entries of Q^{T}b). The fitted values are p = Ax̂, the residual vector e = b − p satisfies A^{T}e = 0, and the minimum sum of squared errors is SSE = ||e||². To fit a line y = C + Dt to points (t₁, y₁), ..., (t_{m}, y_{m}), set A = [1, t₁; ...; 1, t_{m}], x = ⟨C, D⟩, and b = ⟨y₁, ..., y_{m}⟩.

## Key Steps

1. Write the ideal model equation at every data point to form design matrix A, parameter vector x, and data vector b.
2. Compute the normal matrix A^{T}A and right-hand side A^{T}b, or factor A = QR (thin QR) for better numerical accuracy.
3. Solve the normal equations A^{T}Ax̂ = A^{T}b for x̂ (or, on the QR path, solve the upper-triangular system Rx̂ = Q^{T}b by back-substitution).
4. Compute fitted values p = Ax̂ and residuals e = b − p.
5. Verify A^{T}e = 0 (for a line fit, residuals sum to 0 and t · e = 0) and report SSE = ||e||².

## Watch Out

Trying to solve an inconsistent system Ax = b by ordinary row reduction on [A | b]: elementary row operations preserve exact solutions, but nonorthogonal row operations generally change the Euclidean residual norm ||b − Ax||² and can change C(A), spoiling the least-squares fit.

## Diagrams

![Least-squares line y = 0.5 + 1.5t](./assets/diagrams/least-squares-and-linear-regression-picture-1.svg)

## Connections

- **Interactive lesson:** [Least squares and normal equations on Quarry School](https://quarry.school/courses/linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/orthogonality-and-least-squares/least-squares-and-linear-regression.md)
- **Previous in unit:** [Gram-Schmidt and QR factorization](./gram-schmidt-and-qr-factorization.md)
- **Builds on:** [Orthogonal subspaces and projections](../../linear-algebra/orthogonality-and-least-squares/orthogonal-subspaces-and-projections.md) — Deriving the normal equations A^{T}Ax̂ = A^{T}b from orthogonality of the residual to C(A)
- **Builds on:** [Gram-Schmidt and QR factorization](../../linear-algebra/orthogonality-and-least-squares/gram-schmidt-and-qr-factorization.md) — Solving least squares cleanly as Rx̂ = Q^{T}b via thin QR factorization
- **Comes back in:** [Singular value decomposition and PCA](../../linear-algebra/eigenvalues-diagonalization-and-svd/singular-value-decomposition-and-pca.md) — Solving the normal equations A^{T}Ax̂ = A^{T}b to confirm that the pseudoinverse solution A⁺b minimizes ||Ax − b||₂
- **Comes back in:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Exact least-squares linear regression solves the normal equations (X^T X) w = X^T y directly or via QR factorization.
