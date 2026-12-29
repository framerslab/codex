---
id: f850c3c8-8c24-5dd9-b766-3f2d38e0ab07
slug: case-expressions-and-conditional-aggregation
title: CASE and conditional aggregation
summary: A `CASE` expression evaluates `WHEN` conditions in order from top to bottom and returns the `THEN`
  value of the first matching branch, falling back to `ELSE` (or `NULL` when `ELSE` is omitted).
extractiveSummary: A `CASE` expression evaluates `WHEN` conditions in order from top to bottom and returns
  the `THEN` value of the first matching branch, falling back to `ELSE` (or `NULL` when `ELSE` is omitted).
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
  - sql/aggregation-and-joins/aggregates-group-by-and-having
  requires: *id001
  references: []
  seeAlso:
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  - sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# CASE and conditional aggregation

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Aggregation and joins on [Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/case-expressions-and-conditional-aggregation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/case-expressions-and-conditional-aggregation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A `CASE` expression evaluates `WHEN` conditions in order from top to bottom and returns the `THEN` value of the first matching branch, falling back to `ELSE` (or `NULL` when `ELSE` is omitted). Placing `CASE` inside `SUM` or `COUNT` turns one grouped pass into multiple filtered summary columns.

## Core Rule

Order searched `CASE WHEN` branches from most specific (or highest threshold) to broadest, always end with `END`, include an explicit `ELSE` when `NULL` is unwanted, and use `SUM(CASE WHEN cond THEN 1 ELSE 0 END)` or `COUNT(CASE WHEN cond THEN 1 END)` for conditional counts.

## Key Steps

1. Write `CASE WHEN condition THEN result ... ELSE fallback END`, adding an `AS` alias on the `CASE` expression itself when used as a standalone output column, or on the outer `SUM(...)` or `COUNT(...)` when used for conditional aggregation.
2. Check that every branch returns a compatible data type (for example, all text or all numbers).
3. Place `CASE` inside `SUM(...)` with `ELSE 0` to count matching rows or sum conditional amounts per group.
4. Alternatively use `COUNT(CASE WHEN cond THEN 1 END)` with no `ELSE`, relying on `COUNT` to ignore the `NULL` returned for non-matching rows.

## Watch Out

Writing `COUNT(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` counts EVERY row, because `0` is non-NULL and `COUNT` counts any non-NULL value. Either use `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` or omit `ELSE 0` inside `COUNT(CASE WHEN ... THEN 1 END)` so unmatched rows yield `NULL`. Also avoid simple `CASE col WHEN NULL` because `col = NULL` is always `UNKNOWN`; use searched `CASE WHEN col IS NULL`.

## Diagrams

![Grouped bar chart of Paid and Open order counts for East, West, and North.](./assets/diagrams/case-expressions-and-conditional-aggregation-picture-1.svg)

## Connections

- **Interactive lesson:** [CASE and conditional aggregation on Quarry School](https://quarry.school/courses/sql/aggregation-and-joins/case-expressions-and-conditional-aggregation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/aggregation-and-joins/case-expressions-and-conditional-aggregation.md)
- **Previous in unit:** [Aggregates, GROUP BY, and HAVING](./aggregates-group-by-and-having.md)
- **Next in unit:** [INNER and OUTER joins without fan-out](./inner-and-left-joins-without-row-duplication.md)
- **Builds on:** [Aggregates, GROUP BY, and HAVING](../../sql/aggregation-and-joins/aggregates-group-by-and-having.md) — Summarizing grouped rows with SUM and COUNT
- **Comes back in:** [SQL injection and parameterized SQL](../../sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries.md) — Mapping dynamic sort options through a closed CASE allowlist
