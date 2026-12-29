---
id: 398beacb-d589-5802-be3e-8661f15330b8
slug: subqueries-and-common-table-expressions
title: Subqueries and CTEs with WITH
summary: A subquery nests one `SELECT` inside another to compute a scalar value, an inline table, or a
  per-row correlated filter.
extractiveSummary: A subquery nests one `SELECT` inside another to compute a scalar value, an inline table,
  or a per-row correlated filter.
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
  - sql/views-ctes-and-window-functions/creating-and-querying-views
  - sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations
  requires: *id001
  references: []
  seeAlso:
  - sql/views-ctes-and-window-functions/window-functions-partition-and-ranking
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Subqueries and CTEs with WITH

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Views, CTEs, and window functions on [Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A subquery nests one `SELECT` inside another to compute a scalar value, an inline table, or a per-row correlated filter. A Common Table Expression (CTE) introduced by `WITH` lifts nested subqueries into named, sequential steps at the top of a query, and `WITH RECURSIVE` repeats a step to traverse trees and graphs.

## Core Rule

Use `WITH name AS (SELECT ...)` to name intermediate result sets, write scalar subqueries that return exactly one column and at most one row (evaluating to `NULL` when zero rows match), and build each recursive CTE inside `WITH RECURSIVE` from an anchor query combined with a recursive step via `UNION ALL` (or `UNION` when revisiting a node produces an identical complete row) plus explicit cycle prevention or a depth cap for graphs that can loop.

## Key Steps

1. Start the statement with `WITH step_one AS (SELECT ...), step_two AS (SELECT ... FROM step_one)` separated by commas (write `WITH` only once).
2. Keep each CTE focused on one transformation, such as grouping raw rows before computing an overall average.
3. For `WITH RECURSIVE`, write the root rows in the anchor `SELECT`, add `UNION ALL`, and join the CTE name to the table in the second `SELECT`.
4. For graphs that can contain loops, add explicit cycle prevention (tracking visited nodes or capping recursion depth with a `WHERE depth < max_depth` predicate) because `UNION` removes only identical complete rows and will not stop a cycle if a changing column such as `depth` makes each revisit distinct.

## Watch Out

A scalar subquery in `SELECT` or `WHERE x = (SELECT ...)` raises a runtime error if it returns more than one row, and a `WITH RECURSIVE` query over cyclic data loops forever unless you bound the depth or deduplicate visited nodes. Always verify cardinality on scalar subqueries and add a depth limit on recursive traversals.

## Diagrams

![Flowchart from sales table to CTE 1 dept_totals, then CTE 2 overall_avg, both entering Final SELECT.](./assets/diagrams/subqueries-and-common-table-expressions-picture-1.svg)

## Connections

- **Interactive lesson:** [Subqueries and CTEs with WITH on Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions.md)
- **Previous in unit:** [Creating and querying SQL views](./creating-and-querying-views.md)
- **Next in unit:** [Window functions and ranking](./window-functions-partition-and-ranking.md)
- **Builds on:** [Creating and querying SQL views](../../sql/views-ctes-and-window-functions/creating-and-querying-views.md) — Contrasting statement-scoped WITH steps with permanent schema views
- **Builds on:** [Self-joins, anti-joins, and sets](../../sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md) — Stacking recursive expansion steps with UNION ALL
