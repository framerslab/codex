---
id: 077a1f7c-5f51-5ba1-8ce3-da29e2218f48
slug: redis-caching-and-stampedes
title: Redis cache-aside and stampedes
summary: Whereas HTTP caching operates on `GET` responses at browsers and CDN edges, server-side **Redis
  caches** store fine-grained authenticated objects, rate-limit counters, and computed aggregates in memory
  alongside...
extractiveSummary: Whereas HTTP caching operates on `GET` responses at browsers and CDN edges, server-side
  **Redis caches** store fine-grained authenticated objects, rate-limit counters, and computed aggregates
  in memory alongside...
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
  - backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
  - sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Redis cache-aside and stampedes

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Databases, transactions, and caching on [Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/redis-caching-and-stampedes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/redis-caching-and-stampedes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Whereas HTTP caching operates on `GET` responses at browsers and CDN edges, server-side **Redis caches** store fine-grained authenticated objects, rate-limit counters, and computed aggregates in memory alongside application services. Before placing a slow query behind Redis, inspect `EXPLAIN` plans and add the right B-tree index so cache misses execute indexed lookups instead of full-table scans on the primary database.

## Core Rule

Treat Redis as a disposable cache layer (never the sole source of truth for durable records), set bounded TTLs with random jitter, delete keys after database writes, coalesce concurrent misses to mitigate stampedes, and cache short-lived negative sentinels for missing IDs.

## Key Steps

1. Namespace keys with schema versions (`v2:user:42`) so readers switch to the new prefix on deploy without bulk key scans while older keys expire by TTL.
2. On write, commit the database transaction first and `DEL` the affected Redis key afterward rather than calling `SET` with potentially racing data.
3. Add random jitter (for example 10 to 20 percent) to cache TTLs so batches of keys populated together spread their expirations across a wider window.
4. Use in-process single-flight Promises (and optional Redis `SET lock:k 1 NX PX <ms>` leases across pods) so concurrent callers sharing an in-flight operation or valid lease trigger one database query rather than one per caller.
5. Store a short-TTL sentinel (for example `"__NULL__"` for 15 s) for repeated lookups of missing IDs so subsequent lookups for that cached ID return from Redis instead of hitting SQL.

## Watch Out

Calling `KEYS *` in production Redis to invalidate keys by pattern blocks Redis's single-threaded command loop for seconds and freezes every connected API pod. Always track explicit keys, bump a version prefix (`v3:catalog:...`), or use incremental `SCAN` off the hot path.

## Diagrams

![Mermaid sequence diagram with Req A+B, Redis, SingleFlight, and Postgres participants illustrating single-flight cache-miss coalescing.](./assets/diagrams/redis-caching-and-stampedes-picture-1.svg)

## Connections

- **Interactive lesson:** [Redis cache-aside and stampedes on Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/redis-caching-and-stampedes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/redis-caching-and-stampedes.md)
- **Previous in unit:** [HTTP caching, ETags, and CDNs](./http-caching-etags-and-cdns.md)
- **Builds on:** [HTTP caching, ETags, and CDNs](../../backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns.md) — Server-side Redis caching complements public HTTP edge caching for fine-grained authenticated data.
- **Builds on:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — Committing the SQL transaction before deleting the Redis key prevents concurrent writers from overwriting cache out of commit order.
- **Builds on:** [B-tree indexes and EXPLAIN plans](../../sql/transactions-indexing-and-query-safety/b-tree-indexes-and-reading-explain-plans.md) — EXPLAIN plans and B-tree indexes fix underlying slow queries before introducing cache layers.
