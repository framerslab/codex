---
id: 49989f2d-3a67-56bb-8945-9a5207a24654
slug: numpy-ndarrays-dtypes-and-views
title: NumPy arrays, dtypes, and views
summary: A **NumPy `ndarray`** is a grid of values that all share one fixed-width binary data type (`dtype`),
  laid out in a contiguous block of memory.
extractiveSummary: A **NumPy `ndarray`** is a grid of values that all share one fixed-width binary data
  type (`dtype`), laid out in a contiguous block of memory.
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
  - python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg
  - python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# NumPy arrays, dtypes, and views

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Reproducible workflows, NumPy, and pandas on [Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **NumPy `ndarray`** is a grid of values that all share one fixed-width binary data type (`dtype`), laid out in a contiguous block of memory. Unlike a Python list of object pointers, fixed-width storage lets NumPy compute an element's memory offset directly from its shape and strides and slice sub-arrays without copying bytes.

## Core Rule

Check `.shape` and `.dtype` after creating arrays, remember that basic slices return memory-sharing views while boolean masks and fancy indexing return copies, and call `.copy()` whenever you plan to mutate a slice independently.

## Key Steps

1. Create typed arrays with `np.array(..., dtype=np.float64)` or constructors such as `np.zeros`, `np.arange`, and `np.linspace`.
2. Inspect `arr.shape`, `arr.ndim`, `arr.dtype`, and `arr.nbytes` to verify layout and memory footprint.
3. Select rectangular sub-arrays with `arr[row_slice, col_slice]`, keeping in mind the result is a view sharing memory with `arr`.
4. Filter elements by condition using boolean masks (`arr[(arr >= 20) & (arr <= 50)]`), using `&`, `|`, and `~` with parentheses instead of `and`/`or`/`not`.
5. Append `.copy()` before mutating a slice whenever the parent array must remain unchanged.

## Watch Out

Two NumPy pitfalls catch beginners constantly: first, mutating an `int64` array by assigning `arr[0] = 3.9` silently truncates `3.9` to `3` instead of upgrading the array to float; second, writing `arr > 10 and arr < 50` raises `ValueError: The truth value of an array with more than one element is ambiguous`. Always use element-wise `&`, `|`, `~` with parentheses around each comparison: `(arr > 10) & (arr < 50)`.

## Diagrams

![A 2 by 3 matrix grid labeled 2x3 int64 ndarray with columns col 0, col 1, col 2 and values 10, 20, 30 on row 1 and 40, 50, 60 on row 2.](./assets/diagrams/numpy-ndarrays-dtypes-and-views-picture-1.svg)

## Connections

- **Interactive lesson:** [NumPy arrays, dtypes, and views on Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views.md)
- **Previous in unit:** [Data lifecycle and reproducibility](./data-lifecycle-and-reproducibility.md)
- **Next in unit:** [Vectorization, broadcasting, and dot](./vectorization-broadcasting-and-linalg.md)
- **Builds on:** [Data lifecycle and reproducibility](../../python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility.md) — Building on concepts from the previous lesson in this course.
- **Comes back in:** [Vectorization, broadcasting, and dot](../../python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg.md) — NumPy ufuncs run tight compiled loops over the contiguous fixed-width memory buffers of ndarrays.
- **Comes back in:** [Series, DataFrames, loc, and iloc](../../python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md) — pandas columns sit atop contiguous NumPy/Arrow array buffers with explicit copy vs view semantics.
