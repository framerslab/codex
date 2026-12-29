---
id: e9bb615f-8b48-5b78-858e-1fbdd532b972
slug: parameterized-sql-and-pooling
title: Parameterized SQL and pooling
summary: Opening a fresh TCP and TLS connection to PostgreSQL or MySQL on every HTTP request runs a full
  network handshake and allocates a new database backend process per request.
extractiveSummary: Opening a fresh TCP and TLS connection to PostgreSQL or MySQL on every HTTP request
  runs a full network handshake and allocates a new database backend process per request.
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
  - backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense
  - sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries
  - sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
  - backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs
  - backend-development/security-observability-and-scaling/api-security-and-testing-pyramids
  - backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency
  - backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Parameterized SQL and pooling

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Databases, transactions, and caching on [Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Opening a fresh TCP and TLS connection to PostgreSQL or MySQL on every HTTP request runs a full network handshake and allocates a new database backend process per request. Backends instead maintain a bounded **connection pool** (for example 10 to 25 connections per instance) that lends an idle socket to a handler for a query (or across the statements of a short transaction until `COMMIT` or `ROLLBACK`) and returns it immediately in a `finally` block.

## Core Rule

Use parameterized SQL (`$1`, `?`) for all data values, cap connection pool size with explicit acquire and statement timeouts, always release checked-out connections in `finally`, and replace N+1 loops with batched `IN`/`ANY` or `JOIN` queries.

## Key Steps

1. Pass every runtime filter and write value through driver placeholders (`$1`, `$2`), and allowlist any dynamic sort column names via a fixed lookup map.
2. Compute total max connections across replicas (`instances * pool_max`) so the combined total stays below the database's `max_connections` budget with headroom for admin tasks.
3. Set application-chosen bounds for pool acquire timeout (for example 2 s) and per-query `statement_timeout` (for example 5 s) so stalled queries fail fast instead of tying up worker slots.
4. Collect parent IDs into one array and fetch all children in a single batched query, then group children in memory with a `Map`.
5. Log slow queries and query-count-per-request in automated tests to detect N+1 regressions before merge.

## Watch Out

Raising a service's connection pool from 20 to hundreds of connections per pod does not speed up a saturated database: each extra PostgreSQL backend consumes memory and increases CPU context switching and lock contention while risking `max_connections` exhaustion on autoscale. Equally dangerous is relying on ORM lazy loading inside a JSON serializer loop, which hides dozens of N+1 queries behind innocent property accesses.

## Diagrams

![Mermaid sequence diagram with Worker, ConnPool, and Postgres participants illustrating connection checkout, bound SQL, and release.](./assets/diagrams/parameterized-sql-and-pooling-picture-1.svg)

## Connections

- **Interactive lesson:** [Parameterized SQL and pooling on Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md)
- **Next in unit:** [Transactions, locks, migrations](./transactions-isolation-migrations.md)
- **Builds on:** [RBAC, ABAC, and BOLA defense](../../backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md) — Tenant-scoped data queries combine ownership predicates with parameterized SQL and statement timeouts.
- **Builds on:** [SQL injection and parameterized SQL](../../sql/transactions-indexing-and-query-safety/sql-injection-and-parameterized-queries.md) — Bound query parameters separate SQL structure from untrusted values to prevent SQL injection.
- **Builds on:** [INNER and OUTER joins without fan-out](../../sql/aggregation-and-joins/inner-and-left-joins-without-row-duplication.md) — JOINs and batched ANY($1) queries eliminate N+1 child lookup loops.
- **Comes back in:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — Open transactions pin pooled connections, so handlers must keep transactions short and free of network I/O.
- **Comes back in:** [REST, GraphQL, and gRPC tradeoffs](../../backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs.md) — GraphQL DataLoader batching solves the N+1 SQL query trap inside nested resolvers.
- **Comes back in:** [API security and contract tests](../../backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md) — Real-database integration tests exercise parameterized SQL queries, constraints, and migrations directly.
- **Comes back in:** [Logs, metrics, traces, tail latency](../../backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency.md) — Query histograms and trace spans isolate connection-pool queuing and slow SQL tail spikes.
- **Comes back in:** [Config, secrets, graceful shutdown](../../backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md) — Graceful SIGTERM shutdown drains active queries before closing database connection pools.
