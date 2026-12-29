---
id: 78582949-ea5f-5497-8f6d-e7549b0ca8ac
slug: modifying-data-safely-with-insert-update-delete
title: Targeted INSERT, UPDATE, and DELETE
summary: Data Manipulation Language (`INSERT`, `UPDATE`, and `DELETE`) adds, edits, and removes rows inside
  existing tables.
extractiveSummary: Data Manipulation Language (`INSERT`, `UPDATE`, and `DELETE`) adds, edits, and removes
  rows inside existing tables.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - schema-design-and-data-modification
tags:
- computing
- distilled-summary
- quarry-school
- schema-design-and-data-modification
- sql
relationships:
  prerequisites: &id001
  - sql/schema-design-and-data-modification/normalization-and-erd-modeling
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  requires: *id001
  references: []
  seeAlso:
  - sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees
  - sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Targeted INSERT, UPDATE, and DELETE

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Schema design and data modification on [Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Data Manipulation Language (`INSERT`, `UPDATE`, and `DELETE`) adds, edits, and removes rows inside existing tables. Because an `UPDATE` or `DELETE` without a `WHERE` clause modifies or removes every row in the table, a targeted write workflow previews the exact `WHERE` predicate with `SELECT` first and inspects modified rows with `RETURNING`.

## Core Rule

List explicit column names in `INSERT`, preview the exact `WHERE` predicate with `SELECT` before running `UPDATE` or `DELETE`, use `RETURNING` to inspect modified rows, and use `INSERT ... ON CONFLICT DO UPDATE` for upserts (choosing an assignment such as `col = excluded.col` when replaying the same incoming value must leave that column unchanged, since an additive update like `qty = tbl.qty + excluded.qty` changes the stored quantity on each replay whenever adding the increment produces a different stored value).

## Key Steps

1. Write `INSERT INTO tbl (col1, col2) VALUES (...), (...)` with explicit column names rather than relying on positional column order.
2. Before any `UPDATE` or `DELETE`, run a `SELECT` with the exact same `WHERE` clause and confirm the returned row count matches your expectation.
3. Append `RETURNING id, ...` to `INSERT`, `UPDATE`, or `DELETE` so the database reports the exact rows changed.
4. Use `INSERT INTO tbl (...) VALUES (...) ON CONFLICT (key) DO UPDATE SET col = excluded.col` (or accumulate with `tbl.qty + excluded.qty`) when merging new and existing records.

## Watch Out

Running `UPDATE accounts SET active = 0;` or `DELETE FROM accounts;` with no `WHERE` clause is valid SQL and silently updates or deletes EVERY row in the table. Always write and test the `WHERE` clause in a `SELECT` first, and wrap risky batch edits inside a transaction so you can `ROLLBACK` if the affected row count surprises you.

## Diagrams

![Flowchart: 1. Write WHERE -> 2. Run SELECT -> Rows right? -> Yes -> 3. Run UPDATE -> RETURNING check.](./assets/diagrams/modifying-data-safely-with-insert-update-delete-picture-1.svg)

## Connections

- **Interactive lesson:** [Targeted INSERT, UPDATE, and DELETE on Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md)
- **Previous in unit:** [Normalization (1NF-3NF) and ERDs](./normalization-and-erd-modeling.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Previewing target rows with SELECT and WHERE before mutating data
- **Builds on:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Targeting unique or primary keys cleanly in ON CONFLICT upserts
- **Comes back in:** [Transactions, ACID, and isolation](../../sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees.md) — Grouping multiple UPDATE statements into one atomic unit
- **Comes back in:** [B-tree indexes and EXPLAIN plans](../../sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans.md) — Weighing index read speed against INSERT, UPDATE, and DELETE write maintenance
