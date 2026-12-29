---
id: bc231845-ea6f-5751-8a35-90b9a71528fa
slug: vectors-and-linear-combinations
title: Vectors and linear combinations
summary: A **vector** in ℝⁿ is an ordered list of n real numbers ⟨v₁, v₂, ..., vₙ⟩ that adds component
  by component and scales by multiplying every entry by a real scalar.
extractiveSummary: A **vector** in ℝⁿ is an ordered list of n real numbers ⟨v₁, v₂, ..., vₙ⟩ that adds
  component by component and scales by multiplying every entry by a real scalar.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - linear-algebra
  - vectors-and-linear-systems
tags:
- distilled-summary
- linear-algebra
- mathematics
- quarry-school
- vectors-and-linear-systems
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Vectors and linear combinations

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vectors and linear systems on [Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **vector** in ℝⁿ is an ordered list of n real numbers ⟨v₁, v₂, ..., vₙ⟩ that adds component by component and scales by multiplying every entry by a real scalar. A **linear combination** c₁v₁ + c₂v₂ + ... + c_{k}v_{k} adds scaled vectors together, and the **span** of a vector set is the collection of all linear combinations those vectors can reach.

## Core Rule

For u = ⟨u₁, ..., uₙ⟩, v = ⟨v₁, ..., vₙ⟩, and scalar c ∈ ℝ: u + v = ⟨u₁ + v₁, ..., uₙ + vₙ⟩ and cu = ⟨cu₁, ..., cuₙ⟩. Vector b lies in span{v₁, ..., v_{k}} if and only if c₁v₁ + ... + c_{k}v_{k} = b has at least one scalar solution (c₁, ..., c_{k}).

## Key Steps

1. Verify that all vectors being added share the exact same dimension n.
2. Multiply every component of each vector by its assigned scalar weight first.
3. Add corresponding entries position by position from component 1 through component n.
4. To test whether b lies in span{v₁, ..., v_{k}} for small systems you can already solve directly (such as one vector or a 2 × 2 system), write c₁v₁ + ... + c_{k}v_{k} = b for the unknown weights cᵢ and check if a solution exists; you will test arbitrary systems using Gaussian elimination in Lesson 3.

## Watch Out

Assuming any two nonzero vectors in ℝ² span the whole plane. If one vector is a scalar multiple of the other (such as ⟨2, 3⟩ and ⟨−4, −6⟩), both lie on the same line and their span is only that line.

## Diagrams

![u from (0, 0) to (2, 1). v from (0, 0) to (1, 3). 2u + v from (0, 0) to (5, 5). Dashed guides: (0, 0) to (4, 2); (4, 2) to (5, 5).](./assets/diagrams/vectors-and-linear-combinations-picture-1.svg)

## Connections

- **Interactive lesson:** [Vectors and linear combinations on Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations.md)
- **Next in unit:** [Dot products, norms, and angles](./dot-products-norms-and-cross-products.md)
- **Comes back in:** [Dot products, norms, and angles](../../linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md) — Pairing matching positions of coordinate vectors in ℝⁿ to compute dot products and norms
