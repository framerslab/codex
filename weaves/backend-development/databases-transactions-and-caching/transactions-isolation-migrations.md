---
id: 5acd33a6-60f7-5801-851a-44be4153e3e3
slug: transactions-isolation-migrations
title: Transactions, locks, migrations
summary: ACID transactions ensure multi-step balance transfers or inventory reservations commit atomically
  or roll back completely on error, while **isolation levels** govern which concurrent anomalies can occur.
extractiveSummary: ACID transactions ensure multi-step balance transfers or inventory reservations commit
  atomically or roll back completely on error, while **isolation levels** govern which concurrent anomalies
  can occur.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - databases-transactions-and-caching
tags:
- backend-development
- computing
- databases-transactions-and-caching
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
  - sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees
  - sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns
  - backend-development/databases-transactions-and-caching/redis-caching-and-stampedes
  - backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq
  - backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks
  - backend-development/security-observability-and-scaling/scaling-replication-and-resilience
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Transactions, locks, migrations

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Databases, transactions, and caching on [Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/transactions-isolation-migrations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

ACID transactions ensure multi-step balance transfers or inventory reservations commit atomically or roll back completely on error, while **isolation levels** govern which concurrent anomalies can occur. Under PostgreSQL's default `READ COMMITTED`, two simultaneous requests reading `balance = 100` and each subtracting `60` can both overwrite the row (**lost update**), leaving an invalid balance unless protected by atomic updates (`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1`), pessimistic row locks (`SELECT ... FOR UPDATE`), or **optimistic concurrency control** (`WHERE id = $1 AND version = $2`).

## Core Rule

Prevent lost updates with atomic conditional updates, `SELECT ... FOR UPDATE`, or version-checked optimistic locks; keep transactions short and avoid unrelated external network I/O while they are open; and apply schema changes through backward-compatible expand-and-contract steps with lock timeouts.

## Key Steps

1. Prefer atomic single-statement updates (`SET stock = stock - $1 WHERE id = $2 AND stock >= $1`) whenever a business invariant fits one row.
2. Use optimistic locking (`version = version + 1 WHERE id = $1 AND version = $2`) for interactive edit forms, returning `409 Conflict` when zero rows update.
3. Lock multiple rows in ascending primary-key order inside `SELECT ... FOR UPDATE` to break circular wait cycles between concurrent transfers, and retry `40P01` or `40001` errors idempotently.
4. Run `ALTER TABLE` migrations with a short `lock_timeout` (for example `SET lock_timeout = '2s'`) so blocked DDL aborts quickly and limits how long later conflicting live queries can queue behind it, and use `CONCURRENTLY` only for commands that support it such as `CREATE INDEX CONCURRENTLY`.
5. Split column renames or type changes into expand, dual-write, batch backfill, read cutover, retirement of older app versions, stopping writes to the legacy column so no running version references it, and the final contract deploy that drops it.

## Watch Out

Calling a payment gateway API (for example, taking 2 to 10 seconds) inside an open `BEGIN ... COMMIT` transaction holds row locks and pins a pool connection throughout the network round trip. Under a mild slowdown, the entire connection pool saturates and stalls unrelated routes. Record a `pending` row in a fast transaction, call the external API outside the transaction, then record the final state in a second fast transaction.

## Diagrams

![Four connected stage tiles outlining an expand-and-contract migration from nullable column addition to dropping the legacy column once no references remain.](./assets/diagrams/transactions-isolation-migrations-picture-1.svg)

## Connections

- **Interactive lesson:** [Transactions, locks, migrations on Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/transactions-isolation-migrations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md)
- **Previous in unit:** [Parameterized SQL and pooling](./parameterized-sql-and-pooling.md)
- **Next in unit:** [HTTP caching, ETags, and CDNs](./http-caching-etags-and-cdns.md)
- **Builds on:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Open transactions pin pooled connections, so handlers must keep transactions short and free of network I/O.
- **Builds on:** [Transactions, ACID, and isolation](../../sql/transactions-indexing-and-query-safety/transactions-and-acid-guarantees.md) — ACID atomicity and isolation levels govern lost updates, write skew, and locking strategies.
- **Builds on:** [Keys, constraints, and DDL](../../sql/schema-design-and-data-modification/primary-keys-foreign-keys-and-constraints.md) — Expand-and-contract migrations evolve table constraints and columns safely without breaking live queries.
- **Comes back in:** [Redis cache-aside and stampedes](../../backend-development/databases-transactions-and-caching/redis-caching-and-stampedes.md) — Committing the SQL transaction before deleting the Redis key prevents concurrent writers from overwriting cache out of commit order.
- **Comes back in:** [Queues, retries, and dead letters](../../backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md) — The transactional outbox commits domain rows and queued jobs atomically in one SQL transaction.
- **Comes back in:** [Idempotency keys and webhooks](../../backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks.md) — Storing the idempotency key in the same SQL transaction as state updates provides atomic deduplication.
- **Comes back in:** [Scaling, replication, resilience](../../backend-development/security-observability-and-scaling/scaling-replication-and-resilience.md) — Read-your-writes handling addresses stale reads caused by asynchronous replication lag after writes commit on the leader.
