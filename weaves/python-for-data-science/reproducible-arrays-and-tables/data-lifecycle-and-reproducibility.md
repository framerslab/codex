---
id: d9ca0423-bf3f-59b2-8f41-8371eb0b73a4
slug: data-lifecycle-and-reproducibility
title: Data lifecycle and reproducibility
summary: The **data science lifecycle** is an iterative loop from framing a question and acquiring raw
  data to cleaning, exploring, modeling, and communicating results.
extractiveSummary: The **data science lifecycle** is an iterative loop from framing a question and acquiring
  raw data to cleaning, exploring, modeling, and communicating results.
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
  - programming-in-python/organize-a-small-program/import-a-standard-module
  - programming-in-python/errors-and-tests/write-an-expected-result-check
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Data lifecycle and reproducibility

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Reproducible workflows, NumPy, and pandas on [Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **data science lifecycle** is an iterative loop from framing a question and acquiring raw data to cleaning, exploring, modeling, and communicating results. A **reproducible workflow** keeps raw files read-only, pins package versions in an isolated environment, factors reusable logic into Python modules, and runs every notebook top to bottom from a fresh kernel.

## Core Rule

Never overwrite `data/raw/`, write cleaned outputs to `data/processed/`, pin library versions in a virtual environment, factor reusable functions into imported `.py` modules, and run Restart Kernel and Run All Cells before sharing a notebook.

## Key Steps

1. Create an isolated environment with `python3 -m venv .venv`, install pinned packages from `requirements.txt`, and record package versions.
2. Store raw downloaded files untouched inside `data/raw/` with recorded provenance, and reserve `data/processed/` for derived outputs produced by your cleaning scripts.
3. Place reusable loading, cleaning, and validation functions in `src/` modules and import them into notebooks or CLI scripts.
4. Write explicit assertions (`assert`) checking expected columns, non-empty row counts, and key uniqueness at each pipeline boundary.
5. Before committing or sharing a notebook, clear outputs and run Restart Kernel and Run All Cells to check for dependencies on stale kernel state.

## Watch Out

Deleting a cell that defined `cutoff = 10` does not erase `cutoff` from the active Jupyter kernel. Downstream cells continue using the cached binding until the notebook is run from a fresh kernel and hits a `NameError`. Run Restart Kernel and Run All Cells before sharing a notebook.

## Diagrams

![Left-to-right flowchart from data/raw to Pinned venv, then src/*.py, then Notebook, then Verified report.](./assets/diagrams/data-lifecycle-and-reproducibility-picture-1.svg)

## Connections

- **Interactive lesson:** [Data lifecycle and reproducibility on Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility.md)
- **Next in unit:** [NumPy arrays, dtypes, and views](./numpy-ndarrays-dtypes-and-views.md)
- **Builds on:** [Import a standard module](../../programming-in-python/organize-a-small-program/import-a-standard-module.md) — Factoring reusable data cleaning helpers into Python modules imported cleanly into notebooks.
- **Builds on:** [Write an expected-result check](../../programming-in-python/errors-and-tests/write-an-expected-result-check.md) — Writing automated assertion checks to verify row counts, schemas, and key uniqueness at pipeline boundaries.
- **Comes back in:** [NumPy arrays, dtypes, and views](../../python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views.md) — Building on concepts from the previous lesson in this course.
