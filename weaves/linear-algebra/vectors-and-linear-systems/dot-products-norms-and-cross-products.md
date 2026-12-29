---
id: 4b7e4d33-a5fe-5325-af07-919cd4f45b9b
slug: dot-products-norms-and-cross-products
title: Dot products, norms, and angles
summary: The **dot product** u · v = u₁v₁ + ...
extractiveSummary: The **dot product** u · v = u₁v₁ + ...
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
  prerequisites: &id001
  - linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - linear-algebra/vectors-and-linear-systems/gaussian-elimination-and-rref
  - linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes
  - machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors
  - machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering
  - machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Dot products, norms, and angles

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Vectors and linear systems on [Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **dot product** u · v = u₁v₁ + ... + uₙvₙ multiplies matching coordinates of two vectors in ℝⁿ and adds the products to produce a single scalar. It defines Euclidean length ||v|| = √{v · v}, the angle θ between nonzero vectors u and v via cos θ = (u · v) / (||u|| ||v||), and orthogonality whenever u · v = 0. In ℝ³, the **cross product** u × v returns a vector orthogonal to both inputs: when u and v are nonparallel (so u × v ≠ 0), it points in a perpendicular direction normal to the plane they span; when u and v are parallel or either input is zero, u × v = 0 (orthogonal to both inputs, with no direction or defined angle).

## Core Rule

For u, v ∈ ℝⁿ: u · v = ∑_{i=1}^{n} uᵢvᵢ, ||v|| = √{v · v}, unit vector v̂ = v / ||v|| for v ≠ 0, and |u · v| ≤ ||u|| ||v|| (Cauchy-Schwarz). Nonzero vectors are orthogonal when u · v = 0. In ℝ³, u × v = ⟨u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁⟩ is orthogonal to both u and v, and a plane through x₀ with nonzero normal n satisfies n · (x − x₀) = 0.

## Key Steps

1. Multiply corresponding components of u and v and sum all terms to get the scalar u · v.
2. Compute each norm ||u|| = √{u · u} and ||v|| = √{v · v}; divide a nonzero vector by its norm to obtain a unit vector.
3. Find the angle θ ∈ [0°, 180°] between nonzero vectors by computing the ratio r = (u · v) / (||u|| ||v||) ∈ [−1, 1] and taking θ = arccos(r): for any ratio r ∈ [−1, 1], arccos(r) returns the unique angle θ ∈ [0°, 180°] with cos θ = r (for an acute angle in a right triangle, cosine is adjacent over hypotenuse and sine is opposite over hypotenuse, and cosine turns negative on (90°, 180°]). If u · v = 0, then θ = 90°; when r is not a standard exact cosine value, leave θ in arccos form or evaluate it numerically.
4. In ℝ³, compute u × v by the cyclic component formula and verify u · (u × v) = 0 and v · (u × v) = 0.
5. Write a plane from a point x₀ and normal n by expanding n · (x − x₀) = 0 into ax + by + cz = d.

## Watch Out

Writing a dot product as a vector ⟨u₁v₁, u₂v₂⟩ instead of adding those products into a single scalar, or reversing the middle component of u × v to u₁v₃ − u₃v₁ instead of the cyclic order u₃v₁ − u₁v₃.

## Diagrams

![u from (0, 0) to (4, 0). v from (0, 0) to (2, 2). Dashed guides: (2, 0) to (2, 2).](./assets/diagrams/dot-products-norms-and-cross-products-picture-1.svg)

![Vectors u = ⟨4, 0⟩ and v = ⟨2, 2⟩ have u · v = 8, ||u|| = 4, ||v|| = 2√2, so θ = 45°.](./assets/diagrams/dot-products-norms-and-cross-products-picture-2.svg)

## Connections

- **Interactive lesson:** [Dot products, norms, and angles on Quarry School](https://quarry.school/courses/linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/vectors-and-linear-systems/dot-products-norms-and-cross-products.md)
- **Previous in unit:** [Vectors and linear combinations](./vectors-and-linear-combinations.md)
- **Next in unit:** [Gaussian elimination and RREF](./gaussian-elimination-and-rref.md)
- **Builds on:** [Vectors and linear combinations](../../linear-algebra/vectors-and-linear-systems/vectors-and-linear-combinations.md) — Pairing matching positions of coordinate vectors in ℝⁿ to compute dot products and norms
- **Comes back in:** [Matrix multiplication and transposes](../../linear-algebra/matrices-inverses-and-determinants/matrix-multiplication-and-transposes.md) — Computing each entry (AB)ᵢⱼ as the dot product of row i of A and column j of B
- **Comes back in:** [Naive Bayes, k-NN, and SVMs](../../machine-learning/probabilistic-and-linear-classifiers/naive-bayes-knn-and-support-vectors.md) — Linear SVM margins equal 2 / ||w|| and rely directly on vector norms and inner products.
- **Comes back in:** [k-means and hierarchical clusters](../../machine-learning/unsupervised-learning-and-embeddings/k-means-and-hierarchical-clustering.md) — k-means inertia sums squared Euclidean norms ||x_i − μ_k||² between points and their assigned centroids, and each silhouette value (b − a) / max(a, b) compares a point's average Euclidean distance ||x_i − x_j|| to the other points in its own cluster (a) with its average distance to the points of the nearest other cluster (b).
- **Comes back in:** [CNNs and self-attention basics](../../machine-learning/neural-networks-and-responsible-ml/cnns-and-self-attention-intuition.md) — Scaled dot-product self-attention scores pairwise query-key relevance with dot products (Q K^T) divided by the constant √d_k.
