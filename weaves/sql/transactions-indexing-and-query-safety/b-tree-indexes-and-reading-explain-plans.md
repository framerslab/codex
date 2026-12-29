---
id: 2949fd06-fc76-5ad0-8b80-6d5294cecbf1
slug: b-tree-indexes-and-reading-explain-plans
title: B-tree indexes and EXPLAIN plans
summary: A B-tree index stores sorted copies of one or more columns with pointers back to table rows,
  allowing the query planner to locate matching keys through tree traversal rather than scanning every
  table row.
extractiveSummary: A B-tree index stores sorted copies of one or more columns with pointers back to table
  rows, allowing the query planner to locate matching keys through tree traversal rather than scanning
  every table row.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - transactions-indexing-and-query-safety
tags:
- computing
- distilled-summary
- quarry-school
- sql
- transactions-indexing-and-query-safety
relationships:
  prerequisites: &id001
  - sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  - sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete
  requires: *id001
  references: []
  seeAlso:
  - sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries
  - backend-development/databases-transactions-and-caching/redis-caching-and-stampedes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# B-tree indexes and EXPLAIN plans

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Transactions, indexing, and query safety on [Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A B-tree index stores sorted copies of one or more columns with pointers back to table rows, allowing the query planner to locate matching keys through tree traversal rather than scanning every table row. Reading `EXPLAIN QUERY PLAN` (or `EXPLAIN` in PostgreSQL) shows whether a query uses an index (`SEARCH`) or scans every row (`SCAN`), and whether predicates are sargable.

## Core Rule

Order composite B-tree index columns with equality columns first and range or sort columns next (the leftmost-prefix rule), keep indexed columns bare in `WHERE` (sargable), inspect the chosen query plan with `EXPLAIN QUERY PLAN` or `EXPLAIN`, and use execution statistics such as `EXPLAIN ANALYZE` where supported to verify runtime index usage.

## Key Steps

1. Run `EXPLAIN QUERY PLAN` (SQLite) or `EXPLAIN (ANALYZE, BUFFERS)` (PostgreSQL) on slow queries before guessing.
2. Create a B-tree index with `CREATE INDEX idx_name ON tbl (eq_col, range_col)` putting equality predicates before range predicates.
3. Include queried columns in the index when appropriate so the engine can answer from a covering index without fetching base table rows.
4. For columns storing ISO-8601 date strings (`YYYY-MM-DD`), rewrite function filters such as `SUBSTR(hired_on, 1, 4) = '2026'` as bare-column ranges (`hired_on >= '2026-01-01' AND hired_on < '2027-01-01'`).

## Watch Out

Wrapping an indexed column in a function (`WHERE LOWER(email) = 'ana@example.org'` or `WHERE SUBSTR(hired_on, 1, 4) = '2026'`) or leading a `LIKE` pattern with a wildcard (`LIKE '%maps'`) cannot use a plain B-tree index on the bare column and causes the planner to scan instead of performing a range search. Keep predicates sargable or define an explicit expression index when case-insensitive search is needed.

## Diagrams

![Line chart comparing linear full-scan reads against slowly growing illustrative B-tree lookup reads as table pages increase.](./assets/diagrams/b-tree-indexes-and-reading-explain-plans-picture-1.svg)

## Connections

- **Interactive lesson:** [B-tree indexes and EXPLAIN plans on Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans.md)
- **Previous in unit:** [Transactions, ACID, and isolation](./transactions-and-acid-guarantees.md)
- **Next in unit:** [SQL injection and parameterized SQL](./sql-injection-and-parameterized-queries.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Writing sargable WHERE predicates on bare columns
- **Builds on:** [Targeted INSERT, UPDATE, and DELETE](../../sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md) — Weighing index read speed against INSERT, UPDATE, and DELETE write maintenance
- **Comes back in:** [Redis cache-aside and stampedes](../../backend-development/databases-transactions-and-caching/redis-caching-and-stampedes.md) — EXPLAIN plans and B-tree indexes fix underlying slow queries before introducing cache layers.
