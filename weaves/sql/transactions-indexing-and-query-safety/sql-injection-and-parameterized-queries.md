---
id: 5cade493-85fa-582e-8f3d-91e87d66e800
slug: sql-injection-and-parameterized-queries
title: SQL injection and parameterized SQL
summary: SQL injection occurs when an application concatenates untrusted user input directly into a SQL
  command string, allowing input characters to alter the query's grammar and clauses.
extractiveSummary: SQL injection occurs when an application concatenates untrusted user input directly
  into a SQL command string, allowing input characters to alter the query's grammar and clauses.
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
  - sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  - sql/aggregation-and-joins/case-expressions-and-conditional-aggregation
  requires: *id001
  references: []
  seeAlso:
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# SQL injection and parameterized SQL

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Transactions, indexing, and query safety on [Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

SQL injection occurs when an application concatenates untrusted user input directly into a SQL command string, allowing input characters to alter the query's grammar and clauses. Parameterized queries (prepared statements) compile the SQL template separately from bound parameter values so bound parameter values are passed as data rather than parsed as SQL tokens.

## Core Rule

Pass every untrusted value through prepared-statement placeholders (`?` or `$1`), never string concatenation or f-strings. For dynamic column names or `ORDER BY` directions that placeholders cannot bind, map the input through a strict allowlist of fixed constants.

## Key Steps

1. Write SQL statements with driver placeholders (`SELECT id, role FROM users WHERE username = ?` or `$1`) and pass values in the separate parameter array.
2. Never interpolate request fields into SQL strings, even inside `LIKE`, `IN`, or `LIMIT` clauses; bind the `LIKE` pattern (such as `'%' || ? || '%'`), one placeholder per `IN` list element (such as `IN (?, ?)`), and the integer `LIMIT` value through placeholders instead.
3. When an endpoint lets users pick a sort column or direction, map the requested key through a closed `CASE` or application allowlist table to fixed identifiers.
4. Connect applications using a least-privilege database role that holds only the `SELECT`, `INSERT`, `UPDATE`, and `DELETE` permissions it needs.

## Watch Out

Attempting to bind a table or column name with a placeholder (such as `ORDER BY ?`) treats the placeholder as a constant text string rather than a column name, silently disabling sorting without throwing an error. Never fall back to concatenating raw input; use a strict allowlist map that translates known option names to hard-coded SQL identifiers.

## Diagrams

![Sequence diagram: App prepares SQL with ?, Database returns a statement handle or acknowledgment depending on the interface, App binds parameter values (which cannot change the SQL syntax) and executes the prepared statement, and Database returns result rows.](./assets/diagrams/sql-injection-and-parameterized-queries-picture-1.svg)

## Connections

- **Interactive lesson:** [SQL injection and parameterized SQL on Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries.md)
- **Previous in unit:** [B-tree indexes and EXPLAIN plans](./b-tree-indexes-and-reading-explain-plans.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Keeping WHERE predicates safe from injected SQL operators
- **Builds on:** [CASE and conditional aggregation](../../sql/aggregation-and-joins/case-expressions-and-conditional-aggregation.md) — Mapping dynamic sort options through a closed CASE allowlist
- **Comes back in:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Bound query parameters separate SQL structure from untrusted values to prevent SQL injection.
