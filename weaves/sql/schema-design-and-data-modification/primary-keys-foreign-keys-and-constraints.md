---
id: 5c6d2aa6-5d0c-5d9c-b0b3-f74e3cf4d659
slug: primary-keys-foreign-keys-and-constraints
title: Keys, constraints, and DDL
summary: Data Definition Language (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`) declares a table's columns,
  data types, defaults, and constraints.
extractiveSummary: Data Definition Language (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`) declares a table's
  columns, data types, defaults, and constraints.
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
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso:
  - sql/schema-design-and-data-modification/normalization-and-erd-modeling
  - sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete
  - sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Keys, constraints, and DDL

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Schema design and data modification on [Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Data Definition Language (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`) declares a table's columns, data types, defaults, and constraints. A `PRIMARY KEY` identifies every row uniquely, a `FOREIGN KEY` requires every child reference to match a parent key, `NOT NULL`, `UNIQUE`, and `CHECK` restrict stored values, and `DEFAULT` supplies a value when an `INSERT` omits that column.

## Core Rule

Give every table a `PRIMARY KEY`, enforce column restrictions with `NOT NULL`, `UNIQUE`, and `CHECK`, use `DEFAULT` to supply a fallback value when an `INSERT` omits a column, and link parent-child tables with `FOREIGN KEY ... REFERENCES parent(id)` plus an explicit `ON DELETE` policy.

## Key Steps

1. Choose a stable `PRIMARY KEY` (`INTEGER PRIMARY KEY` or a natural unique code) for every table.
2. Add `NOT NULL` to every column that must always hold a value, `DEFAULT` for standard fallback values, and `CHECK (...)` for domain rules such as `price >= 0`.
3. Declare `REFERENCES parent(id)` with `ON DELETE RESTRICT`, `ON DELETE CASCADE`, or `ON DELETE SET NULL` according to whether child records should block deletion, disappear, or stay detached.
4. Use `ALTER TABLE tbl ADD COLUMN ...` to append a new column to an existing table definition.

## Watch Out

In SQLite, foreign key checks default to OFF for backwards compatibility unless you execute `PRAGMA foreign_keys = ON;` on the connection. Also use `ON DELETE CASCADE` with care on financial or audit tables, where deleting a customer could erase required invoice history; prefer `ON DELETE RESTRICT` when history must remain intact.

## Diagrams

![ER diagram: MEMBER (id PK, email) borrows LOAN (id PK, mem_id FK, book_id FK), and BOOK (id PK, title) is lent_as LOAN.](./assets/diagrams/primary-keys-foreign-keys-and-constraints-picture-1.svg)

## Connections

- **Interactive lesson:** [Keys, constraints, and DDL on Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md)
- **Next in unit:** [Normalization (1NF-3NF) and ERDs](./normalization-and-erd-modeling.md)
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Understanding relational tables and typed columns
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Enforcing non-NULL values and handling ON DELETE SET NULL
- **Comes back in:** [Normalization (1NF-3NF) and ERDs](../../sql/schema-design-and-data-modification/normalization-and-erd-modeling.md) — Modeling parent-child relationships with primary and foreign keys
- **Comes back in:** [Targeted INSERT, UPDATE, and DELETE](../../sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md) — Targeting unique or primary keys cleanly in ON CONFLICT upserts
- **Comes back in:** [Transactions, ACID, and isolation](../../sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees.md) — Relying on schema constraints to uphold transaction consistency
- **Comes back in:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — Expand-and-contract migrations evolve table constraints and columns safely without breaking live queries.
