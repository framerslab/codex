---
id: a9f887dc-1a98-5e3f-bda6-c275d98c90a7
slug: transactions-and-acid-guarantees
title: Transactions, ACID, and isolation
summary: A transaction groups one or more SQL statements into an all-or-nothing unit of work bounded by
  `BEGIN`, `COMMIT`, and `ROLLBACK`.
extractiveSummary: A transaction groups one or more SQL statements into an all-or-nothing unit of work
  bounded by `BEGIN`, `COMMIT`, and `ROLLBACK`.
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
  - sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  requires: *id001
  references: []
  seeAlso:
  - sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Transactions, ACID, and isolation

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Transactions, indexing, and query safety on [Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A transaction groups one or more SQL statements into an all-or-nothing unit of work bounded by `BEGIN`, `COMMIT`, and `ROLLBACK`. The SQL transaction model defines four ACID properties: Atomicity (all statements commit or roll back together), Consistency (constraints hold across transitions), Isolation (concurrent transactions are separated according to the chosen isolation level), and Durability (committed changes persist after completion).

## Core Rule

Wrap multi-statement state changes in `BEGIN` and `COMMIT`, undo failed or canceled work with `ROLLBACK` (or partial `SAVEPOINT` / `ROLLBACK TO`), and set the transaction isolation level according to which concurrency anomalies (dirty reads, non-repeatable reads, or phantom reads) the workload must disallow.

## Key Steps

1. Open an explicit transaction with `BEGIN TRANSACTION` (or `BEGIN`) before related writes that must succeed or fail together.
2. Keep external network calls and user prompts outside `BEGIN ... COMMIT` blocks so transaction locks are held only while the database statements run.
3. Use `SAVEPOINT name` and `ROLLBACK TO SAVEPOINT name` when one recoverable step inside a larger transaction must unwind without discarding earlier work.
4. Finish with `COMMIT` once every check passes (including after unwinding and recovering from a step with `ROLLBACK TO SAVEPOINT`), or `ROLLBACK` the entire transaction on an unrecovered application or constraint error.

## Watch Out

Reading a balance in application code, computing `new_balance = balance - 50`, and issuing `UPDATE accounts SET balance = new_balance` under default `READ COMMITTED` allows a lost update when two concurrent withdrawals read the same starting balance. Perform relative updates atomically (`SET balance = balance - 50 WHERE balance >= 50`), lock the row (`SELECT ... FOR UPDATE`), or raise the isolation level.

## Diagrams

![State diagram: start -> Active -> Committed (COMMIT) -> end, or Active -> Aborted (ROLLBACK) -> end.](./assets/diagrams/transactions-and-acid-guarantees-picture-1.svg)

## Connections

- **Interactive lesson:** [Transactions, ACID, and isolation on Quarry School](https://quarry.school/courses/sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees.md)
- **Next in unit:** [B-tree indexes and EXPLAIN plans](./b-tree-indexes-and-reading-explain-plans.md)
- **Builds on:** [Targeted INSERT, UPDATE, and DELETE](../../sql/schema-design-and-data-modification/modifying-data-safely-with-insert-update-delete.md) — Grouping multiple UPDATE statements into one atomic unit
- **Builds on:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Relying on schema constraints to uphold transaction consistency
- **Comes back in:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — ACID atomicity and isolation levels govern lost updates, write skew, and locking strategies.
