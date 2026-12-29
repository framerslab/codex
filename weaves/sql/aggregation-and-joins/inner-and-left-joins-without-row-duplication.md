---
id: c2c4014b-5ec5-5934-913a-43a73c04223c
slug: inner-and-left-joins-without-row-duplication
title: INNER and OUTER joins without fan-out
summary: A SQL `JOIN` combines rows from two tables that satisfy an `ON` condition.
extractiveSummary: A SQL `JOIN` combines rows from two tables that satisfy an `ON` condition.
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
  - sql/aggregation-and-joins/case-expressions-and-conditional-aggregation
  - sql/aggregation-and-joins/aggregates-group-by-and-having
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations
  - sql/views-ctes-and-window-functions/creating-and-querying-views
  - sql/schema-design-and-data-modification/normalization-and-erd-modeling
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# INNER and OUTER joins without fan-out

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Aggregation and joins on [Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A SQL `JOIN` combines rows from two tables that satisfy an `ON` condition. `INNER JOIN` returns only matched pairs, while `LEFT OUTER JOIN` preserves every row from the left table and fills unmatched right columns with `NULL`. In a one-to-many join, each parent row repeats once per matching child row, which multiplies parent column values if they are summed directly after the join.

## Core Rule

Use explicit `JOIN ... ON` syntax, put right-side filters in `ON` when unmatched left rows should be preserved (using `WHERE` only when you intentionally want to filter the joined result), and pre-aggregate a one-to-many child table to one row per join key before joining when fan-out would distort a parent aggregate such as `SUM`, `COUNT`, or `AVG`.

## Key Steps

1. Identify the join key and cardinality (1:1, 1:N, or M:N) before writing the `JOIN`.
2. Choose `INNER JOIN` when unmatched rows should be dropped, or `LEFT JOIN` when every left-side record must appear even with no right-side match.
3. Place conditions that restrict which right-side rows match a `LEFT JOIN` in the `ON` clause so unmatched left rows stay in the output.
4. When aggregating metrics from two different grains (such as team budgets and individual expenses) and fan-out would distort parent aggregates like `SUM` or `COUNT`, aggregate the many-side in a subquery or CTE first so each key appears at most once.

## Watch Out

Filtering a column from the right side of a `LEFT JOIN` inside `WHERE` (such as `WHERE o.status = 'paid'`) silently converts the `LEFT JOIN` into an `INNER JOIN`, because `NULL = 'paid'` evaluates to `UNKNOWN` and drops every unmatched left row. Keep right-table match filters inside `ON` whenever unmatched left rows must remain in the result.

## Diagrams

![ER diagram: CUSTOMER (id, name, budget) places zero or many ORDER (id, cust_id, total), which holds one or many LINE_ITEM (id, ord_id, qty).](./assets/diagrams/inner-and-left-joins-without-row-duplication-picture-1.svg)

## Connections

- **Interactive lesson:** [INNER and OUTER joins without fan-out on Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md)
- **Previous in unit:** [CASE and conditional aggregation](./case-expressions-and-conditional-aggregation.md)
- **Next in unit:** [Self-joins, anti-joins, and sets](./self-joins-anti-joins-and-set-operations.md)
- **Builds on:** [Aggregates, GROUP BY, and HAVING](../../sql/aggregation-and-joins/aggregates-group-by-and-having.md) — Pre-aggregating child rows before summing parent totals
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Interpreting NULL padding on unmatched outer-join rows
- **Comes back in:** [Self-joins, anti-joins, and sets](../../sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md) — Using table aliases and LEFT JOIN matching
- **Comes back in:** [Creating and querying SQL views](../../sql/views-ctes-and-window-functions/creating-and-querying-views.md) — Encapsulating multi-table joins and filters as a reusable query
- **Comes back in:** [Normalization (1NF-3NF) and ERDs](../../sql/schema-design-and-data-modification/normalization-and-erd-modeling.md) — Designing separate normalized tables that reconnect cleanly via joins
- **Comes back in:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — JOINs and batched ANY($1) queries eliminate N+1 child lookup loops.
