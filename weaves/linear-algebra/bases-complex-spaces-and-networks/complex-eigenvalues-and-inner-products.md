---
id: 0ec5c192-141b-5263-84ee-770c674747a4
slug: complex-eigenvalues-and-inner-products
title: Complex spaces and inner products
summary: 'Picture a clock hand turning by a fixed angle θ with sin θ ≠ 0: every nonzero real vector swings
  off its line (neither staying on its original ray nor landing on the opposite ray, since both require
  sin θ = 0), so the...'
extractiveSummary: 'Picture a clock hand turning by a fixed angle θ with sin θ ≠ 0: every nonzero real
  vector swings off its line (neither staying on its original ray nor landing on the opposite ray, since
  both require sin θ = 0), so the...'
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
  - linear-algebra/bases-complex-spaces-and-networks/change-of-basis-and-similarity
  - linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem
  - college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Complex spaces and inner products

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Bases, complex spaces, and networks on [Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a clock hand turning by a fixed angle θ with sin θ ≠ 0: every nonzero real vector swings off its line (neither staying on its original ray nor landing on the opposite ray, since both require sin θ = 0), so the rotation has no real invariant lines. Allowing vectors to have complex entries in **complex vector space** Cⁿ restores complex vectors v satisfying Av = λv whose spanned complex eigenlines stay invariant while scaling by conjugate **complex eigenvalues** cos θ ± i sin θ on the unit circle.

## Core Rule

In Cⁿ: (A*)ᵢⱼ = conj(aⱼᵢ), complex inner product ⟨u, v⟩ = u*v = ∑_{i=1}^{n} conj(uᵢ)vᵢ, and ||u|| = √{u*u} ≥ 0. Real matrix A with complex Av = λv always has conjugate pair A(conj(v)) = conj(λ) conj(v). Hermitian H (H* = H) has real eigenvalues, orthogonal eigenvectors for distinct eigenvalues, and an orthonormal eigenbasis (H = UDU*); unitary U (U*U = I) preserves lengths (||Uz|| = ||z||) and has |λ| = 1. A real inner product ⟨f, g⟩ on a real vector space satisfies symmetry ⟨f, g⟩ = ⟨g, f⟩, bilinearity, and positivity (⟨f, f⟩ > 0 for f ≠ 0), such as ⟨f, g⟩ = ∫_{−π}^{π} f(x)g(x) dx on real continuous functions on [−π, π] (or on real L²([−π, π]) with functions identified modulo equality almost everywhere, so a representative supported at a single point has norm 0 and represents the zero element of L²); on complex continuous or L² functions, conjugate the first factor: ∫_{−π}^{π} conj(f(x))g(x) dx.

## Key Steps

1. To compute conjugate transpose A*, transpose rows and columns AND flip the sign of every imaginary part i → −i.
2. Compute complex inner products as u*v (conjugating u first) so ||u||² = u*u is always real and ≥ 0.
3. For a real 2 × 2 matrix whose characteristic quadratic has negative discriminant Δ = tr(A)² − 4 det(A) < 0, the quadratic formula gives conjugate eigenvalues a ± bi with a = tr(A)/2 and b = √{−Δ}/2; compute one eigenvector v for a + bi, and the eigenvector for a − bi is automatically conj(v).
4. Identify Hermitian (H* = H) and unitary (U*U = I) structure immediately to know eigenvalues are real or on the unit circle.
5. To project a function f onto a finite orthogonal family {g₁, ..., g_{N}} of nonzero functions, compute each coefficient c_{k} = ⟨g_{k}, f⟩ / ⟨g_{k}, g_{k}⟩ using the inner product (conjugating the first argument for complex functions), then add the weighted terms S_{N} = ∑_{k=1}^{N} c_{k} g_{k}. For example, projecting f(x) = 1 + 2 cos(x) + 3 sin(x) onto {1, cos x} uses pairwise orthogonality (⟨1, cos x⟩ = ⟨1, sin x⟩ = ⟨cos x, sin x⟩ = 0, ⟨1, 1⟩ = 2π, ⟨cos x, cos x⟩ = ∫_{−π}^{π} cos² x dx = ∫_{−π}^{π} (1 + cos 2x)/2 dx = π since cos 2x completes two full periods over [−π, π] and integrates to 0) to get c₁ = (2π)/(2π) = 1 and c₂ = (2π)/π = 2, giving S₂(x) = 1 + 2 cos(x).

## Watch Out

Computing complex inner products without conjugating (using u^{T}v instead of u*v) or claiming a Hermitian matrix can have imaginary entries on its main diagonal. Because conj(hᵢᵢ) = hᵢᵢ, every diagonal entry of a Hermitian matrix must be real.

## Diagrams

![The unit circle with the point λ₁ at 60° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/complex-eigenvalues-and-inner-products-picture-1.svg)

## Connections

- **Interactive lesson:** [Complex spaces and inner products on Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products.md)
- **Previous in unit:** [Change of basis and similarity](./change-of-basis-and-similarity.md)
- **Next in unit:** [Graph incidence and network matrices](./graph-incidence-and-network-matrices.md)
- **Builds on:** [Symmetric matrices and positive tests](../../linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md) — Extending symmetric and orthogonal matrices to Hermitian and unitary matrices over Cⁿ
- **Builds on:** [The conjugate and dividing complex numbers](../../college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md) — Taking complex conjugates to form conjugate transpose A* and positive complex norms
