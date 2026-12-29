---
id: 699089a5-23da-5911-a449-2ce40f590b69
slug: lag-lead-and-running-totals
title: LAG, LEAD, and running totals
summary: Value window functions `LAG` and `LEAD` read a column from an earlier or later row in the same
  partition without a self-join.
extractiveSummary: Value window functions `LAG` and `LEAD` read a column from an earlier or later row
  in the same partition without a self-join.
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
  - sql/views-ctes-and-window-functions/window-functions-partition-and-ranking
  - sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# LAG, LEAD, and running totals

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Views, CTEs, and window functions on [Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/lag-lead-and-running-totals/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/lag-lead-and-running-totals.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Value window functions `LAG` and `LEAD` read a column from an earlier or later row in the same partition without a self-join. Combining aggregate functions with `OVER (ORDER BY ... ROWS BETWEEN ...)` computes running totals and sliding moving averages across an explicit frame of rows.

## Core Rule

Use `LAG(col, offset, default)` and `LEAD(col, offset, default)` for adjacent-row lookups, and write an explicit `ROWS BETWEEN` frame (such as `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` or `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) whenever you want row-by-row running totals or N-row moving averages.

## Key Steps

1. Partition by the entity key (`PARTITION BY store_id`) so `LAG`, `LEAD`, and running totals never bleed across separate entities.
2. Order by the time or sequence column (`ORDER BY day, id`) inside `OVER (...)`.
3. Subtract `LAG(val, 1) OVER (...)` from `val` to compute row-to-row change between consecutive ordered rows (which equals period-over-period change when every period is present with no gaps).
4. Write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for row-by-row cumulative sums, or `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` for a 3-row trailing moving average.

## Watch Out

Omitting the frame clause in `SUM(amount) OVER (ORDER BY day)` uses `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` by default, which causes sudden jumps on duplicate dates and ends the frame at the last peer of the current row, making `LAST_VALUE(x) OVER (ORDER BY day)` return the last peer of the current row instead of the partition's final row unless you specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`. Always declare the frame explicitly when ties or trailing bounds matter.

## Diagrams

![Line chart comparing Daily sales and Running total across five days.](./assets/diagrams/lag-lead-and-running-totals-picture-1.svg)

## Connections

- **Interactive lesson:** [LAG, LEAD, and running totals on Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/lag-lead-and-running-totals/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/lag-lead-and-running-totals.md)
- **Previous in unit:** [Window functions and ranking](./window-functions-partition-and-ranking.md)
- **Builds on:** [Window functions and ranking](../../sql/views-ctes-and-window-functions/window-functions-partition-and-ranking.md) — Partitioning and ordering windows inside OVER
- **Builds on:** [Self-joins, anti-joins, and sets](../../sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md) — Replacing brittle self-joins with sequential window lookups
