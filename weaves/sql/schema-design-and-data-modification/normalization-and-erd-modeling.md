---
id: ce170db5-5d73-5eee-bfe4-9ac99f77147e
slug: normalization-and-erd-modeling
title: Normalization (1NF-3NF) and ERDs
summary: Normalization organizes columns into linked tables so each independent fact is stored in one
  table rather than repeated across rows.
extractiveSummary: Normalization organizes columns into linked tables so each independent fact is stored
  in one table rather than repeated across rows.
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
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  requires: *id001
  references: []
  seeAlso:
  - sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete
  - backend-development/data-models-auth-and-access/relational-document-and-encoding
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Normalization (1NF-3NF) and ERDs

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Schema design and data modification on [Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/normalization-and-erd-modeling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/normalization-and-erd-modeling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Normalization organizes columns into linked tables so each independent fact is stored in one table rather than repeated across rows. First Normal Form requires atomic cell values, Second Normal Form removes partial dependencies on composite keys, and Third Normal Form removes transitive dependencies through non-key columns, modeled visually with entity-relationship diagrams.

## Core Rule

Model each distinct entity as its own table, store one atomic value per cell (1NF), remove partial dependencies on composite keys (2NF) and transitive dependencies between non-key columns (3NF), and resolve every many-to-many relationship with a junction table holding both foreign keys.

## Key Steps

1. List the core entities (nouns such as students, courses, products, orders) and draw their cardinalities (1:1, 1:N, or M:N) on an ERD.
2. Check 1NF: split any comma-separated list or repeating numbered columns (`tag1, tag2, tag3`) into a child table with one row per item.
3. Check 2NF and 3NF: move columns that depend on only part of a composite key or on another non-key attribute into their own parent table referenced by a foreign key.
4. For every M:N relationship, create a junction table with a composite `PRIMARY KEY (left_id, right_id)` plus any attributes belonging to the pair itself (such as `grade` or `qty`).

## Watch Out

Storing a comma-separated list of IDs or tags in one text column (breaking 1NF) prevents foreign keys, breaks index lookups, and forces brittle `LIKE '%id%'` queries that accidentally match `'12'` inside `'120'`. Always put multi-valued attributes into a normalized child or junction table.

## Diagrams

![ER diagram: STUDENT (id PK, name) takes ENROLL (stud_id PK,FK, crs_id PK,FK, grade), and COURSE (id PK, title) lists ENROLL.](./assets/diagrams/normalization-and-erd-modeling-picture-1.svg)

## Connections

- **Interactive lesson:** [Normalization (1NF-3NF) and ERDs on Quarry School](https://quarry.school/courses/sql/schema-design-and-data-modification/normalization-and-erd-modeling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/schema-design-and-data-modification/normalization-and-erd-modeling.md)
- **Previous in unit:** [Keys, constraints, and DDL](./primary-keys-foreign-keys-and-constraints.md)
- **Next in unit:** [Targeted INSERT, UPDATE, and DELETE](./modifying-data-safely-with-insert-update-delete.md)
- **Builds on:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Modeling parent-child relationships with primary and foreign keys
- **Builds on:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — Designing separate normalized tables that reconnect cleanly via joins
- **Comes back in:** [Relational, NoSQL, and encoding](../../backend-development/data-models-auth-and-access/relational-document-and-encoding.md) — Relational normalization avoids multi-document drift while document embedding serves cohesive subtrees.
