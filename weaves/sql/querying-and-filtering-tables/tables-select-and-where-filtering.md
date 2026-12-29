---
id: d18b6b6a-bdca-523b-a11c-44ba0b23b8a8
slug: tables-select-and-where-filtering
title: SELECT, FROM, and WHERE filtering
summary: A relational table stores records as rows and attributes as named columns, like a structured
  ledger where every row follows the same column layout.
extractiveSummary: A relational table stores records as rows and attributes as named columns, like a structured
  ledger where every row follows the same column layout.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  - sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  - sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete
  - sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans
  - sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries
  - backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# SELECT, FROM, and WHERE filtering

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Querying and filtering tables on [Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/tables-select-and-where-filtering/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/tables-select-and-where-filtering.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A relational table stores records as rows and attributes as named columns, like a structured ledger where every row follows the same column layout. The `SELECT` statement reads data from a table named in `FROM`, chooses which columns to return, and applies `WHERE` predicates to keep only rows that match your filter conditions.

## Core Rule

Write `SELECT` with explicit column names, name the source table in `FROM`, and filter rows in `WHERE` using comparison operators, `IN`, `BETWEEN`, or `LIKE` (`%` matches any sequence of characters and `_` matches one character).

## Key Steps

1. Name the table in `FROM` so every column name resolves against that table.
2. Write the row condition in `WHERE`, wrapping mixed `AND` and `OR` conditions in parentheses.
3. Use `IN (...)` to match a finite set, `BETWEEN low AND high` for inclusive bounds, and `LIKE` for wildcard text matching.
4. List only the columns you need in `SELECT`, adding `DISTINCT` right after `SELECT` when duplicate output rows must collapse into one.

## Watch Out

Mixing `AND` and `OR` without parentheses changes the meaning of a filter. `WHERE genre = 'atlas' OR genre = 'science' AND price < 20` is read as `genre = 'atlas' OR (genre = 'science' AND price < 20)`, which keeps expensive atlases. Always wrap the `OR` branch in parentheses: `WHERE (genre = 'atlas' OR genre = 'science') AND price < 20`.

## Diagrams

![Flowchart from books table to WHERE filter, then Keep branch to SELECT columns, then Result rows.](./assets/diagrams/tables-select-and-where-filtering-picture-1.svg)

## Connections

- **Interactive lesson:** [SELECT, FROM, and WHERE filtering on Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/tables-select-and-where-filtering/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/tables-select-and-where-filtering.md)
- **Next in unit:** [NULL logic, ORDER BY, and LIMIT](./null-logic-sorting-and-limiting-rows.md)
- **Comes back in:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Filtering rows with WHERE predicates
- **Comes back in:** [Query evaluation order and expressions](../../sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions.md) — Using FROM, WHERE, SELECT, and DISTINCT clauses
- **Comes back in:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Understanding relational tables and typed columns
- **Comes back in:** [Targeted INSERT, UPDATE, and DELETE](../../sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md) — Previewing target rows with SELECT and WHERE before mutating data
- **Comes back in:** [B-tree indexes and EXPLAIN plans](../../sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans.md) — Writing sargable WHERE predicates on bare columns
- **Comes back in:** [SQL injection and parameterized SQL](../../sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries.md) — Keeping WHERE predicates safe from injected SQL operators
- **Comes back in:** [RBAC, ABAC, and BOLA defense](../../backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md) — Tenant-scoped SQL WHERE predicates close Broken Object Level Authorization at the data layer.
