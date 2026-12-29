---
id: 90b742d1-3e8c-51af-b75b-f5462a48a2fd
slug: self-joins-anti-joins-and-set-operations
title: Self-joins, anti-joins, and sets
summary: A self-join pairs a table with itself under two distinct aliases to connect hierarchical or peer
  rows such as employees and managers.
extractiveSummary: A self-join pairs a table with itself under two distinct aliases to connect hierarchical
  or peer rows such as employees and managers.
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
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions
  - sql/views-ctes-and-window-functions/lag-lead-and-running-totals
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Self-joins, anti-joins, and sets

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Aggregation and joins on [Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A self-join pairs a table with itself under two distinct aliases to connect hierarchical or peer rows such as employees and managers. Anti-joins return rows that have no match in another table using `NOT EXISTS` or `LEFT JOIN ... IS NULL`, while set operations (`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`) stack query results vertically.

## Core Rule

Always give both copies of a self-joined table distinct aliases, prefer `NOT EXISTS` (or `LEFT JOIN ... WHERE right.key IS NULL`) over `NOT IN` for nullable anti-joins, and ensure both sides of `UNION`, `UNION ALL`, `INTERSECT`, or `EXCEPT` select the same number of compatible columns.

## Key Steps

1. For a self-join, write `FROM tbl AS a LEFT JOIN tbl AS b ON a.parent_id = b.id` so top-level rows with `NULL` parents are preserved.
2. For an anti-join, write `WHERE NOT EXISTS (SELECT 1 FROM child AS c WHERE c.parent_id = p.id)` so `NULL` keys in `child` never poison the filter.
3. Use `EXISTS` as a semi-join when you only need to check whether at least one matching child row exists without multiplying parent rows.
4. Choose `UNION ALL` to keep every row from both queries, `UNION` to deduplicate, `INTERSECT` for shared rows, and `EXCEPT` for rows in the first query absent from the second.

## Watch Out

Using `WHERE id NOT IN (SELECT fk FROM other_table)` when `fk` can contain `NULL` silently returns zero rows for the entire query. Always use `NOT EXISTS` or `LEFT JOIN ... WHERE other.fk IS NULL` for anti-joins.

## Diagrams

![Flowchart connecting Query A and Query B into UNION ALL, INTERSECT, and EXCEPT.](./assets/diagrams/self-joins-anti-joins-and-set-operations-picture-1.svg)

## Connections

- **Interactive lesson:** [Self-joins, anti-joins, and sets on Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md)
- **Previous in unit:** [INNER and OUTER joins without fan-out](./inner-and-left-joins-without-row-duplication.md)
- **Builds on:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — Using table aliases and LEFT JOIN matching
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Applying three-valued NULL logic to avoid the NOT IN trap
- **Comes back in:** [Subqueries and CTEs with WITH](../../sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions.md) — Stacking recursive expansion steps with UNION ALL
- **Comes back in:** [LAG, LEAD, and running totals](../../sql/views-ctes-and-window-functions/lag-lead-and-running-totals.md) — Replacing brittle self-joins with sequential window lookups
