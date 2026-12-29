---
id: 5e58d865-8713-5cfb-a635-4461c1104b38
slug: vectorization-broadcasting-and-linalg
title: Vectorization, broadcasting, and dot
summary: '**Vectorization** replaces Python element-by-element loops with NumPy **universal functions
  (ufuncs)** that execute compiled C loops over contiguous memory buffers.'
extractiveSummary: '**Vectorization** replaces Python element-by-element loops with NumPy **universal
  functions (ufuncs)** that execute compiled C loops over contiguous memory buffers.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - reproducible-arrays-and-tables
tags:
- computing
- distilled-summary
- python-for-data-science
- quarry-school
- reproducible-arrays-and-tables
relationships:
  prerequisites: &id001
  - python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing
  - python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Vectorization, broadcasting, and dot

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Reproducible workflows, NumPy, and pandas on [Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Vectorization** replaces Python element-by-element loops with NumPy **universal functions (ufuncs)** that execute compiled C loops over contiguous memory buffers. **Broadcasting** lets ufuncs combine arrays of different shapes without allocating a tiled copy, while the `@` matrix-multiplication operator runs compiled linear algebra routines for dot products and projections.

## Core Rule

Align shapes from the rightmost axis for broadcasting (axes must match or equal 1), use `axis=0` to reduce down columns and `axis=1` across rows, and use `@` for matrix multiplication while reserving `*` for element-wise products.

## Key Steps

1. Replace explicit Python element loops with ufuncs (`np.log`, `np.exp`, `np.where`) and vectorized arithmetic operators.
2. Check compatibility from the trailing dimension before broadcasting; reshape an existing 1D vector to `(n, 1)` with `v[:, np.newaxis]` when aligning along rows.
3. Pass `axis=0` to reduce down columns and `axis=1` to reduce across rows; add `keepdims=True` during row-wise reductions (`axis=1`) so the `(n, 1)` shape aligns back with the matrix rows (column-wise 1D summaries of shape `(m,)` already align with the trailing axis).
4. Use `A @ B` (or `np.dot`) for matrix-matrix and matrix-vector products, and `np.linalg.solve(A, b)` instead of inverting `A` explicitly when solving linear systems.

## Watch Out

Writing `X - X.mean(axis=1)` on a `(3, 2)` array raises `ValueError: operands could not be broadcast together with shapes (3,2) (3,)`. On a square `(3, 3)` array, it runs without raising an error and broadcasts the 1D row means across columns instead of rows. Pass `keepdims=True` (`X - X.mean(axis=1, keepdims=True)`) so row summaries keep shape `(3, 1)`. Also distinguish `*` (element-wise multiply) from `@` (matrix multiply).

## Diagrams

![Table with columns Left shape, Right shape, and Result: (3, 2) with (2,) gives (3, 2); (3, 2) with (3, 1) gives (3, 2); (3, 2) with (3,) raises ValueError.](./assets/diagrams/vectorization-broadcasting-and-linalg-picture-1.svg)

## Connections

- **Interactive lesson:** [Vectorization, broadcasting, and dot on Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg.md)
- **Previous in unit:** [NumPy arrays, dtypes, and views](./numpy-ndarrays-dtypes-and-views.md)
- **Next in unit:** [Series, DataFrames, loc, and iloc](./pandas-series-dataframes-and-indexing.md)
- **Builds on:** [NumPy arrays, dtypes, and views](../../python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views.md) — NumPy ufuncs run tight compiled loops over the contiguous fixed-width memory buffers of ndarrays.
- **Comes back in:** [Series, DataFrames, loc, and iloc](../../python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md) — Replacing row-wise Python iteration with vectorized column math and np.where keeps DataFrame transforms fast.
- **Comes back in:** [Monte Carlo and bootstrap intervals](../../python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md) — Computing resample statistics across axis=1 on a 2D NumPy matrix avoids slow Python loops.
