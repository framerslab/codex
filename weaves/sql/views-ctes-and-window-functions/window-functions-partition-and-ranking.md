---
id: 715def67-3149-598d-9026-2fc01caa64b5
slug: window-functions-partition-and-ranking
title: Window functions and ranking
summary: A window function computes a value across a related set of rows defined by an `OVER (...)` clause
  while preserving every original input row instead of collapsing groups.
extractiveSummary: A window function computes a value across a related set of rows defined by an `OVER
  (...)` clause while preserving every original input row instead of collapsing groups.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - views-ctes-and-window-functions
tags:
- computing
- distilled-summary
- quarry-school
- sql
- views-ctes-and-window-functions
relationships:
  prerequisites: &id001
  - sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions
  - sql/aggregation-and-joins/aggregates-group-by-and-having
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/views-ctes-and-window-functions/lag-lead-and-running-totals
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Window functions and ranking

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Views, CTEs, and window functions on [Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/window-functions-partition-and-ranking/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/window-functions-partition-and-ranking.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A window function computes a value across a related set of rows defined by an `OVER (...)` clause while preserving every original input row instead of collapsing groups. `PARTITION BY` splits rows into independent windows, `ORDER BY` sequences rows inside each window, and `ROW_NUMBER`, `RANK`, and `DENSE_RANK` assign positions across ties.

## Core Rule

Define the window scope with `OVER (PARTITION BY group_col ORDER BY sort_col)`. Because window functions are evaluated after `WHERE`, `GROUP BY`, and `HAVING`, wrap a window query in a CTE or subquery before filtering on its computed rank (for example, `WHERE rn <= 2`).

## Key Steps

1. Pick the ranking function based on tie rules: `ROW_NUMBER()` for up to N rows per group, `RANK()` for competition-style gaps, or `DENSE_RANK()` for top-N distinct scores.
2. Specify `PARTITION BY` inside `OVER (...)` when numbering must restart at 1 for each group.
3. Add a unique tie-breaker inside `ORDER BY` for `ROW_NUMBER()` so tied rows receive repeatable numbers.
4. Place the window query inside a `WITH` CTE and apply `WHERE rn <= N` in the outer `SELECT`.

## Watch Out

Writing `WHERE ROW_NUMBER() OVER (...) <= 2` directly in the same query fails because window functions are evaluated after `WHERE`. Always compute the window function in a CTE or subquery first, then filter on the alias in the outer `WHERE`.

## Diagrams

![Grouped bar chart comparing ROW_NUM, RANK, and DENSE values across Ana, Ben, Cara, and Dev.](./assets/diagrams/window-functions-partition-and-ranking-picture-1.svg)

## Connections

- **Interactive lesson:** [Window functions and ranking on Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/window-functions-partition-and-ranking/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/window-functions-partition-and-ranking.md)
- **Previous in unit:** [Subqueries and CTEs with WITH](./subqueries-and-common-table-expressions.md)
- **Next in unit:** [LAG, LEAD, and running totals](./lag-lead-and-running-totals.md)
- **Builds on:** [Aggregates, GROUP BY, and HAVING](../../sql/aggregation-and-joins/aggregates-group-by-and-having.md) — Contrasting grouped row collapse with row-preserving partitions
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Ordering rows deterministically with ORDER BY
- **Comes back in:** [LAG, LEAD, and running totals](../../sql/views-ctes-and-window-functions/lag-lead-and-running-totals.md) — Partitioning and ordering windows inside OVER
