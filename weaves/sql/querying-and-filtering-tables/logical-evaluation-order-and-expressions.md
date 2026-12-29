---
id: 22432d5d-c8e0-5838-ae6a-a04f6d7383a6
slug: logical-evaluation-order-and-expressions
title: Query evaluation order and expressions
summary: SQL evaluates a query in a fixed logical order that differs from the order you type its clauses.
extractiveSummary: SQL evaluates a query in a fixed logical order that differs from the order you type
  its clauses.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - querying-and-filtering-tables
tags:
- computing
- distilled-summary
- quarry-school
- querying-and-filtering-tables
- sql
relationships:
  prerequisites: &id001
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/querying-and-filtering-tables/string-date-casting-and-null-functions
  - sql/aggregation-and-joins/aggregates-group-by-and-having
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Query evaluation order and expressions

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Querying and filtering tables on [Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

SQL evaluates a query in a fixed logical order that differs from the order you type its clauses. The engine resolves `FROM` tables first, filters rows with `WHERE`, computes `SELECT` expressions and column aliases, removes duplicates with `DISTINCT`, sorts rows in `ORDER BY`, and applies `LIMIT` last.

## Core Rule

Follow logical clause order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`. Repeat the underlying expression in `WHERE` (or wrap it in a subquery or CTE) instead of referencing a `SELECT` alias.

## Key Steps

1. Read any SQL query in logical clause order: start at `FROM`, then `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, and finally `LIMIT` (skipping clauses the query does not use).
2. Give computed expressions clear names with `AS`, such as `unit_price * qty AS line_total`.
3. Repeat the expression in `WHERE` (`WHERE unit_price * qty >= 32`) because `WHERE` runs before `SELECT` defines aliases.
4. Use a decimal literal such as `5.0 / 2` when you need decimal division instead of truncated integer division.

## Watch Out

Writing `WHERE line_total >= 32` fails in PostgreSQL and ANSI SQL with an undefined column error because `WHERE` executes before `SELECT` creates `line_total`. Repeating the expression in `WHERE` or computing it first in a CTE uses only names already in scope when `WHERE` runs.

## Diagrams

![Pipeline showing logical query stages in order: 1. FROM, 2. WHERE, 3. SELECT AS, 4. ORDER BY, 5. LIMIT.](./assets/diagrams/logical-evaluation-order-and-expressions-picture-1.svg)

## Connections

- **Interactive lesson:** [Query evaluation order and expressions on Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions.md)
- **Previous in unit:** [NULL logic, ORDER BY, and LIMIT](./null-logic-sorting-and-limiting-rows.md)
- **Next in unit:** [Strings, dates, CAST, and COALESCE](./string-date-casting-and-null-functions.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Using FROM, WHERE, SELECT, and DISTINCT clauses
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Ordering and capping results with ORDER BY and LIMIT
- **Comes back in:** [Aggregates, GROUP BY, and HAVING](../../sql/aggregation-and-joins/aggregates-group-by-and-having.md) — Distinguishing row-level WHERE filtering from post-grouping HAVING
