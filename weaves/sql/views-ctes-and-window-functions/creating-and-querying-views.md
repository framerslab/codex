---
id: 7ee6b85c-3bbb-594e-b056-bbdeed1c4136
slug: creating-and-querying-views
title: Creating and querying SQL views
summary: A SQL view is a named, stored `SELECT` query that behaves like a virtual table when you query
  it.
extractiveSummary: A SQL view is a named, stored `SELECT` query that behaves like a virtual table when
  you query it.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - views-ctes-and-window-functions
tags:
- computing
- distilled-summary
- quarry-school
- sql
- views-ctes-and-window-functions
relationships:
  prerequisites: &id001
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  requires: *id001
  references: []
  seeAlso:
  - sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Creating and querying SQL views

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Views, CTEs, and window functions on [Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/creating-and-querying-views/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/creating-and-querying-views.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A SQL view is a named, stored `SELECT` query that behaves like a virtual table when you query it. Creating a view stores its query definition rather than copying row data, so every `SELECT` against the view re-runs against the live base tables and always sees newly inserted or updated rows.

## Core Rule

Define a view with `CREATE VIEW name AS SELECT ...` using explicit column names, query it like any table, and remove it with `DROP VIEW IF EXISTS name`. A standard view always reads current base-table data and stores no separate copy of rows.

## Key Steps

1. Write and verify the underlying `SELECT` query with explicit column names and unambiguous aliases.
2. Wrap it in `CREATE VIEW view_name AS ...` so downstream queries can read from `view_name` directly.
3. Query the view with `SELECT`, `WHERE`, and `ORDER BY` in the same way as a base table.
4. When changing a view's definition, drop and recreate it (or use `CREATE OR REPLACE VIEW` in PostgreSQL) while preserving existing column names, types, and order that callers depend on.

## Watch Out

Defining a view with `SELECT *` locks the column list to the columns present when `CREATE VIEW` ran (or silently breaks callers when base columns change), and stacking views three or four layers deep hides expensive joins and duplicate scans. Always name columns explicitly and keep view hierarchies shallow.

## Diagrams

![Flowchart from orders and customers tables to VIEW paid_orders, then Live query to SELECT output.](./assets/diagrams/creating-and-querying-views-picture-1.svg)

## Connections

- **Interactive lesson:** [Creating and querying SQL views on Quarry School](https://quarry.school/courses/sql/views-ctes-and-window-functions/creating-and-querying-views/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/views-ctes-and-window-functions/creating-and-querying-views.md)
- **Next in unit:** [Subqueries and CTEs with WITH](./subqueries-and-common-table-expressions.md)
- **Builds on:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — Encapsulating multi-table joins and filters as a reusable query
- **Comes back in:** [Subqueries and CTEs with WITH](../../sql/views-ctes-and-window-functions/subqueries-and-common-table-expressions.md) — Contrasting statement-scoped WITH steps with permanent schema views
