---
id: a5b6d2b4-2d56-54e3-8331-32617a86c22d
slug: relational-document-and-encoding
title: Relational, NoSQL, and encoding
summary: Choosing a data model depends on how records relate and evolve.
extractiveSummary: Choosing a data model depends on how records relate and evolve.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - data-models-auth-and-access
tags:
- backend-development
- computing
- data-models-auth-and-access
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
  - sql/schema-design-and-data-modification/normalization-and-erd-modeling
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/data-models-auth-and-access/password-hashing-and-sessions
  - backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Relational, NoSQL, and encoding

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Data models, auth, and access control on [Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/relational-document-and-encoding/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/relational-document-and-encoding.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Choosing a data model depends on how records relate and evolve. Normalized relational tables store shared entities in one authoritative place with foreign keys, whereas document stores embed tightly coupled tree data for single-read locality. Many-to-many relationships (such as users, teams, and invoices) fit SQL tables where joins reference one source row and foreign keys enforce referential integrity; self-contained hierarchies (such as a form definition or immutable audit snapshot) fit document storage directly.

## Core Rule

Default to relational tables when entities share many-to-many references or transactional invariants; embed documents for cohesive subtrees; and keep JSON and Protobuf schemas compatible during rollout by adding optional fields only where existing readers tolerate unknown keys or tags and new readers handle missing fields (supplying defaults in application code for JSON), retiring fields only after dependent readers and writers migrate, and reserving deleted Protobuf field numbers permanently.

## Key Steps

1. Map entity relationships first: if the same record is updated independently and referenced from multiple parents, normalize it into a relational table.
2. Use JSON for external developer-facing HTTP APIs and consider Protobuf for internal RPCs or event streams where typed binary schemas fit.
3. Configure readers to ignore unknown additive fields so older running servers can parse payloads written by newly deployed nodes (forward compatibility).
4. Supply sensible defaults whenever a newly added optional field is absent in older stored records (backward compatibility).
5. Mark deleted Protobuf field numbers `reserved` so future schema edits do not reuse an old tag number.

## Watch Out

Embedding unbounded lists (such as all comments or audit events) inside a single document forces reads and appends to load and rewrite an ever-growing payload (read/write amplification) until it hits storage size limits (for example, 16 MB); store unbounded one-to-many records in a separate table or collection indexed by the parent key (such as `user_id`). Also watch for single-deploy JSON key renames (such as changing `cents` to `amount_cents` in one rollout): first deploy readers that accept both names while new writers dual-write both names, wait until every reader accepts `amount_cents` and every old writer emitting only `cents` is retired, stop writing `cents`, and remove `cents` in a final deploy.

## Diagrams

![Table comparing JSON (UTF-8) text key names and optional key addition against Protobuf numeric tags that must never be reused.](./assets/diagrams/relational-document-and-encoding-picture-1.svg)

## Connections

- **Interactive lesson:** [Relational, NoSQL, and encoding on Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/relational-document-and-encoding/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/relational-document-and-encoding.md)
- **Next in unit:** [Password hashing and sessions](./password-hashing-and-sessions.md)
- **Builds on:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — Additive backward and forward compatibility rules parallel non-breaking REST schema evolution.
- **Builds on:** [Normalization (1NF-3NF) and ERDs](../../sql/schema-design-and-data-modification/normalization-and-erd-modeling.md) — Relational normalization avoids multi-document drift while document embedding serves cohesive subtrees.
- **Comes back in:** [REST, GraphQL, and gRPC tradeoffs](../../backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs.md) — gRPC builds on compact Protocol Buffers encoding and HTTP/2 for internal RPC performance.
