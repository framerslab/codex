---
id: 93ee547e-b152-5d16-a79d-10768880ca22
slug: null-logic-sorting-and-limiting-rows
title: NULL logic, ORDER BY, and LIMIT
summary: '`NULL` represents a missing or unknown value in a table cell, never zero and never an empty
  string.'
extractiveSummary: '`NULL` represents a missing or unknown value in a table cell, never zero and never
  an empty string.'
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
  requires: *id001
  references: []
  seeAlso:
  - sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions
  - sql/querying-and-filtering-tables/string-date-casting-and-null-functions
  - sql/aggregation-and-joins/aggregates-group-by-and-having
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  - sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations
  - sql/views-ctes-and-window-functions/window-functions-partition-and-ranking
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# NULL logic, ORDER BY, and LIMIT

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Querying and filtering tables on [Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

`NULL` represents a missing or unknown value in a table cell, never zero and never an empty string. Because any equality test with `NULL` evaluates to `UNKNOWN`, SQL requires `IS NULL` or `IS NOT NULL` to filter missing cells, while `ORDER BY` and `LIMIT` sort matching rows and cap the returned count.

## Core Rule

Test missing values with `IS NULL` or `IS NOT NULL` rather than `=` or `!=`, and when `LIMIT` must select rows deterministically, pair it with an `ORDER BY` clause whose keys together uniquely order the result (such as ending on a primary key or a unique combination of columns).

## Key Steps

1. Use `col IS NULL` to find missing cells and `col IS NOT NULL` to require present values.
2. Remember three-valued truth rules: `TRUE AND UNKNOWN` is `UNKNOWN`, `FALSE AND UNKNOWN` is `FALSE`, and `TRUE OR UNKNOWN` is `TRUE`.
3. Add `ORDER BY col1 DESC, col2 ASC` to control row order; append a primary key or tie-breaker columns that together uniquely order rows when ties are possible.
4. Add `LIMIT n` (and optional `OFFSET k`) at the end of the query to return one page of sorted rows.

## Watch Out

Writing `WHERE status != 'canceled'` drops rows where `status` is `NULL`, because `NULL != 'canceled'` is `UNKNOWN`, not `TRUE`. To keep missing statuses alongside non-canceled rows, write `WHERE status != 'canceled' OR status IS NULL` (or `WHERE status IS NOT 'canceled'` in SQLite / `IS DISTINCT FROM` in PostgreSQL).

## Diagrams

![Flowchart showing WHERE check producing TRUE, FALSE, or UNKNOWN NULL, with only TRUE leading to Keep row.](./assets/diagrams/null-logic-sorting-and-limiting-rows-picture-1.svg)

## Connections

- **Interactive lesson:** [NULL logic, ORDER BY, and LIMIT on Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md)
- **Previous in unit:** [SELECT, FROM, and WHERE filtering](./tables-select-and-where-filtering.md)
- **Next in unit:** [Query evaluation order and expressions](./logical-evaluation-order-and-expressions.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Filtering rows with WHERE predicates
- **Comes back in:** [Query evaluation order and expressions](../../sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions.md) — Ordering and capping results with ORDER BY and LIMIT
- **Comes back in:** [Strings, dates, CAST, and COALESCE](../../sql/querying-and-filtering-tables/string-date-casting-and-null-functions.md) — Handling missing NULL values explicitly
- **Comes back in:** [Aggregates, GROUP BY, and HAVING](../../sql/aggregation-and-joins/aggregates-group-by-and-having.md) — Recognizing how NULL inputs affect counts and averages
- **Comes back in:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — Interpreting NULL padding on unmatched outer-join rows
- **Comes back in:** [Self-joins, anti-joins, and sets](../../sql/aggregation-and-joins/self-joins-anti-joins-and-set-operations.md) — Applying three-valued NULL logic to avoid the NOT IN trap
- **Comes back in:** [Window functions and ranking](../../sql/views-ctes-and-window-functions/window-functions-partition-and-ranking.md) — Ordering rows deterministically with ORDER BY
- **Comes back in:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Enforcing non-NULL values and handling ON DELETE SET NULL
- **Comes back in:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — Deterministic ORDER BY with LIMIT underpins keyset cursor pagination without page drift.
