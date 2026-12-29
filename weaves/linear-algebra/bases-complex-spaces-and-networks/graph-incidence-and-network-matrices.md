---
id: 8f227e9c-72cc-5ca9-95d8-0238a1239444
slug: graph-incidence-and-network-matrices
title: Graph incidence and network matrices
summary: Picture a pipe network of n junctions (nodes) linked by m pipes, each marked with an arrow (directed
  edge) as a chosen reference direction for signed flow (positive along the arrow, negative against it).
extractiveSummary: Picture a pipe network of n junctions (nodes) linked by m pipes, each marked with an
  arrow (directed edge) as a chosen reference direction for signed flow (positive along the arrow, negative
  against it).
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
  - linear-algebra/bases-complex-spaces-and-networks/complex-eigenvalues-and-inner-products
  - linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity
  - linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem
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

# Graph incidence and network matrices

> **Distilled Summary** — Part of [Linear Algebra](https://quarry.school/courses/linear-algebra/) → Bases, complex spaces, and networks on [Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a pipe network of n junctions (nodes) linked by m pipes, each marked with an arrow (directed edge) as a chosen reference direction for signed flow (positive along the arrow, negative against it). Encoding each pipe from tail junction i to distinct head junction j as a row with −1 at column i and +1 at column j builds the m × n **incidence matrix** A of a loopless directed graph.

## Core Rule

For a loopless directed graph with n nodes, m edges, and c weakly connected components (connected components of the underlying undirected graph, ignoring orientations): its m × n incidence matrix A has rank r = n − c. Thus: (1) dim N(A) = c (one constant-potential vector per weakly connected component). (2) dim N(A^{T}) = m − n + c (Euler's formula for independent signed cycles in the underlying graph; Kirchhoff's Current Law is A^{T}y = 0). (3) The n × n graph Laplacian L = A^{T}A = D_{undir} − M_{undir} uses the total-degree diagonal matrix D_{undir} and symmetric adjacency matrix M_{undir} of the underlying undirected graph (orientations ignored, edge multiplicities retained); L is symmetric positive semidefinite with x^{T}Lx = ||Ax||² = ∑_{edges (i,j)} (xⱼ − xᵢ)² ≥ 0. A walk of length k is a sequence of k consecutive edges (vertices and edges may repeat); for the directed adjacency matrix M (where Mᵢⱼ counts the number of directed edges from i to j), entry (M^{k})ᵢⱼ counts the exact number of directed walks of length k from node i to node j.

## Key Steps

1. Build m × n incidence matrix A (loopless graph) by giving each edge one row with −1 at its tail node, +1 at its distinct head node, and 0 elsewhere.
2. Find a maximal linearly independent set of original rows of A (for example, via the pivot columns of A^{T}): those actual edges form a spanning forest (one spanning tree per weakly connected component, where a spanning tree connects every node in its component without forming a cycle), giving rank r = n − c.
3. Find N(A) (constant potentials on each weakly connected component) and N(A^{T}) (all signed circulations obeying Kirchhoff's Current Law A^{T}y = 0, with independent signed cycle vectors forming a basis).
4. Form the graph Laplacian L = A^{T}A = D_{undir} − M_{undir} (underlying undirected degrees on diagonal, minus undirected edge multiplicities off diagonal) to measure smoothness x^{T}Lx.
5. To count directed walks of length k between nodes, form the n × n directed adjacency matrix M (Mᵢⱼ = number of edges from i to j) and compute M^{k}.

## Watch Out

Confusing the incidence matrix A (m × n, edges by nodes, entries −1, 0, +1) with the adjacency matrix M (n × n, nodes by nodes, where Mᵢⱼ counts directed edges from i to j). Compute the graph Laplacian via L = A^{T}A (equivalently D_{undir} − M_{undir} on the underlying undirected graph), while powers M^{k} of the adjacency matrix count length-k directed walks.

## Diagrams

![Laplacian L = A^T A. Columns: n₁, n₂, n₃. Row 1: 2, -1, -1. Row 2: -1, 2, -1. Row 3: -1, -1, 2](./assets/diagrams/graph-incidence-and-network-matrices-picture-1.svg)

## Connections

- **Interactive lesson:** [Graph incidence and network matrices on Quarry School](https://quarry.school/courses/linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linear-algebra/bases-complex-spaces-and-networks/graph-incidence-and-network-matrices.md)
- **Previous in unit:** [Complex spaces and inner products](./complex-eigenvalues-and-inner-products.md)
- **Builds on:** [Four subspaces and rank-nullity](../../linear-algebra/vector-spaces-and-transformations/four-fundamental-subspaces-and-rank-nullity.md) — Interpreting N(A), C(A^{T}), and N(A^{T}) of an incidence matrix as potentials, spanning trees, and loops
- **Builds on:** [Symmetric matrices and positive tests](../../linear-algebra/eigenvalues-diagonalization-and-svd/symmetric-matrices-and-spectral-theorem.md) — Analyzing the symmetric positive semidefinite graph Laplacian L = A^{T}A and its nonnegative eigenvalues
