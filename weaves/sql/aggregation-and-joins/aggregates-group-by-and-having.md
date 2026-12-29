---
id: 4cc60994-c3c6-55ce-8dee-72bf9ddaa8c9
slug: aggregates-group-by-and-having
title: Aggregates, GROUP BY, and HAVING
summary: 'Aggregate functions combine many table rows into one summary number per group: `COUNT` counts
  rows or present values, `SUM` totals numbers, `AVG` computes the mean, and `MIN` and `MAX` find extremes.'
extractiveSummary: 'Aggregate functions combine many table rows into one summary number per group: `COUNT`
  counts rows or present values, `SUM` totals numbers, `AVG` computes the mean, and `MIN` and `MAX` find
  extremes.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - aggregation-and-joins
tags:
- aggregation-and-joins
- computing
- distilled-summary
- quarry-school
- sql
relationships:
  prerequisites: &id001
  - sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/aggregation-and-joins/case-expressions-and-conditional-aggregation
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  - sql/views-ctes-and-window-functions/window-functions-partition-and-ranking
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Aggregates, GROUP BY, and HAVING

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Aggregation and joins on [Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/aggregates-group-by-and-having/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/aggregates-group-by-and-having.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Aggregate functions combine many table rows into one summary number per group: `COUNT` counts rows or present values, `SUM` totals numbers, `AVG` computes the mean, and `MIN` and `MAX` find extremes. `GROUP BY` partitions rows into buckets by shared keys, while `HAVING` filters completed groups after aggregation finishes.

## Core Rule

Use `WHERE` to filter individual rows before grouping, list every non-aggregated `SELECT` column in `GROUP BY`, and use `HAVING` to filter grouped rows after aggregation (typically on group aggregates, though `HAVING` can also reference grouping columns). Remember that `COUNT(*)` counts every row in the group while `COUNT(col)`, `SUM(col)`, and `AVG(col)` ignore `NULL`.

## Key Steps

1. Filter out excluded raw rows (such as canceled or void records) in `WHERE` first.
2. List the bucket columns in `GROUP BY` so each distinct key combination produces one output row.
3. Compute summaries in `SELECT` with `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, or `MAX(col)`.
4. Add `HAVING` after `GROUP BY` to keep only groups whose aggregated metric satisfies your threshold.

## Watch Out

Writing an aggregate inside `WHERE`, such as `WHERE SUM(amount) >= 100`, raises an error because `WHERE` runs before rows are grouped. Put row filters in `WHERE` and aggregate filters in `HAVING`. Also avoid selecting ungrouped columns outside aggregate functions, which PostgreSQL rejects and SQLite fills from an arbitrary row in the group.

## Diagrams

![Bar chart of sales by category with a horizontal dashed cutoff rule.](./assets/diagrams/aggregates-group-by-and-having-picture-1.svg)

## Connections

- **Interactive lesson:** [Aggregates, GROUP BY, and HAVING on Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/aggregates-group-by-and-having/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/aggregates-group-by-and-having.md)
- **Next in unit:** [CASE and conditional aggregation](./case-expressions-and-conditional-aggregation.md)
- **Builds on:** [Query evaluation order and expressions](../../sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions.md) — Distinguishing row-level WHERE filtering from post-grouping HAVING
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Recognizing how NULL inputs affect counts and averages
- **Comes back in:** [CASE and conditional aggregation](../../sql/aggregation-and-joins/case-expressions-and-conditional-aggregation.md) — Summarizing grouped rows with SUM and COUNT
- **Comes back in:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — Pre-aggregating child rows before summing parent totals
- **Comes back in:** [Window functions and ranking](../../sql/views-ctes-and-window-functions/window-functions-partition-and-ranking.md) — Contrasting grouped row collapse with row-preserving partitions
