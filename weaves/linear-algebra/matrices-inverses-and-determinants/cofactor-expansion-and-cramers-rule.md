---
id: 446b3174-4412-515c-87e3-3c32d203608d
slug: cofactor-expansion-and-cramers-rule
title: Cofactors, adjugate, and Cramer's rule
summary: 'Think of expanding a determinant along a row with many zeros like inspecting a hallway of offices:
  you skip every empty room and inspect only the occupied ones.'
extractiveSummary: 'Think of expanding a determinant along a row with many zeros like inspecting a hallway
  of offices: you skip every empty room and inspect only the occupied ones.'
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
  - linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations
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

# Cofactors, adjugate, and Cramer's rule

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Matrices, inverses, and determinants on [Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of expanding a determinant along a row with many zeros like inspecting a hallway of offices: you skip every empty room and inspect only the occupied ones. **Cofactor expansion** computes any n × n determinant by walking along one chosen row or column, multiplying each entry aᵢⱼ by its signed subdeterminant **cofactor** Cᵢⱼ = (−1)^{i+j} det(Mᵢⱼ) (where Mᵢⱼ deletes row i and column j), and summing. When det(A) ≠ 0, transposing the cofactor matrix yields the **adjugate** adj(A) = C^{T}, giving A⁻¹ = [[1|det(A)]] adj(A), and replacing column i of A with the right-hand side b to form Aᵢ yields **Cramer's rule**, xᵢ = [[det(Aᵢ)|det(A)]].

## Core Rule

With base case det([a]) = a and adj([a]) = [1] (defining the determinant of the empty 0 × 0 minor as 1, so [a]⁻¹ = [1/a] when a ≠ 0), for any n × n matrix (n ≥ 2) expanding along any row i gives det(A) = ∑_{j=1}^{n} aᵢⱼ Cᵢⱼ, where Cᵢⱼ = (−1)^{i+j} det(Mᵢⱼ) and Mᵢⱼ deletes row i and column j. The adjugate matrix adj(A) has (i, j) entry Cⱼᵢ, satisfying A · adj(A) = det(A) Iₙ. When det(A) ≠ 0, A⁻¹ = [[1|det(A)]] adj(A), and the unique solution of Ax = b has components xᵢ = [[det(Aᵢ)|det(A)]], where Aᵢ replaces column i of A with b.

## Key Steps

1. Scan every row and column of A and pick the one containing the most zeros.
2. For each nonzero entry aᵢⱼ in that row or column, determine its checkerboard sign (−1)^{i+j}.
3. Delete row i and column j to form minor Mᵢⱼ, compute det(Mᵢⱼ), and multiply by (−1)^{i+j} aᵢⱼ.
4. Add the signed products to get det(A).
5. To solve for a single unknown xᵢ by Cramer's rule (with det(A) ≠ 0), replace column i of A with b to form Aᵢ and divide det(Aᵢ) by det(A).

## Watch Out

Forgetting to transpose the cofactor matrix when forming adj(A) = C^{T}, or dropping the alternating (−1)^{i+j} signs when expanding along a row or column.

## Diagrams

![Expand along row 2. Columns: c₁, c₂, c₃. Row 1: 2, 0, 3. Row 2: 0, 4, 0. Row 3: 1, 5, 2](./assets/diagrams/cofactor-expansion-and-cramers-rule-picture-1.svg)

## Connections

- **Interactive lesson:** [Cofactors, adjugate, and Cramer's rule on Quarry School](https://quarry.school/courses/linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/matrices-inverses-and-determinants/cofactor-expansion-and-cramers-rule.md)
- **Previous in unit:** [Determinants as signed volume](./determinants-area-and-row-operations.md)
- **Builds on:** [Determinants as signed volume](../../linear-algebra/matrices-inverses-and-determinants/determinants-area-and-row-operations.md) — Evaluating smaller (n − 1) × (n − 1) minor determinants inside cofactor expansion
