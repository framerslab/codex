---
id: 20fa35a5-cb15-5de9-a77f-fdad28e2cecf
slug: rest-resources-pagination-openapi
title: REST resources, cursors, OpenAPI
summary: REST APIs build on HTTP methods and status codes by naming collections as plural nouns rather
  than verbs (`/v1/orders`, `/v1/orders/{orderId}/items`) and letting the HTTP method express the operation.
extractiveSummary: REST APIs build on HTTP methods and status codes by naming collections as plural nouns
  rather than verbs (`/v1/orders`, `/v1/orders/{orderId}/items`) and letting the HTTP method express the
  operation.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - http-and-rest-api-design
tags:
- backend-development
- computing
- distilled-summary
- http-and-rest-api-design
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/http-and-rest-api-design/http-anatomy-methods-and-status
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape
  - backend-development/data-models-auth-and-access/relational-document-and-encoding
  - backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# REST resources, cursors, OpenAPI

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → HTTP semantics and REST API design on [Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/rest-resources-pagination-openapi/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

REST APIs build on HTTP methods and status codes by naming collections as plural nouns rather than verbs (`/v1/orders`, `/v1/orders/{orderId}/items`) and letting the HTTP method express the operation. Keep nesting shallow (at most one parent-child hop) so URLs stay stable when ownership rules evolve, and express optional views through query parameters (`?status=open&sort=-created_at`).

## Core Rule

Model resources as plural nouns, cap page sizes with an API-defined maximum, use keyset/cursor pagination with a unique tie-breaker column on live feeds, and treat your OpenAPI document as the single source of truth for request, response, and error shapes.

## Key Steps

1. Name collections with plural lowercase nouns (`/v1/projects`, `/v1/projects/{id}/tasks`) and avoid verb paths like `/getProjectById`.
2. Allowlist filterable and sortable fields explicitly (`status`, `created_at`), mapping allowed filter keys to indexed `WHERE` predicates and allowed sort keys to indexed `ORDER BY` expressions rather than interpolating client input into SQL.
3. Fetch `limit + 1` rows in keyset queries, set `has_more` when the extra row exists, discard that extra row before returning the first `limit` rows, and build `next_cursor` from the last returned row (not the discarded extra row) to avoid running a separate `COUNT(*)` query on every page.
4. Encode the cursor tuple (`created_at` and unique `id`) as an opaque base64url token and document it as opaque so callers pass it back verbatim instead of parsing internal column names.
5. Run automated OpenAPI schema diff and validation checks in CI so unintended removals, renames, or type narrowing on existing `/v1` operations fail before deploy, and mark retiring fields `deprecated: true` in the OpenAPI document so callers can migrate before `/v2`.

## Watch Out

Using a non-unique column like `created_at` alone as a cursor drops rows that share the exact same timestamp. Always pair the sort column with a unique primary key (`WHERE (created_at, id) < ($1, $2)`), and avoid returning bare JSON arrays at the top level because you cannot add pagination cursors later without breaking callers.

## Diagrams

![Three-column table showing Offset SQL scans offset + k rows and shifts pages under inserts, Keyset cursor performs a B-tree seek anchored to the sort tuple, and Opaque token depends on the underlying pagination strategy for both deep page cost and live inserts.](./assets/diagrams/rest-resources-pagination-openapi-picture-1.svg)

## Connections

- **Interactive lesson:** [REST resources, cursors, OpenAPI on Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/rest-resources-pagination-openapi/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md)
- **Previous in unit:** [HTTP anatomy, methods, and status](./http-anatomy-methods-and-status.md)
- **Next in unit:** [Middleware pipelines and validation](./middleware-pipelines-and-validation.md)
- **Builds on:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — REST resource modeling pairs plural noun URIs with standard HTTP methods and status codes.
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Deterministic ORDER BY with LIMIT underpins keyset cursor pagination without page drift.
- **Builds on:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — JSON serialization rules require explicit OpenAPI contract validation on API payloads.
- **Comes back in:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Strict runtime validation enforces published OpenAPI schemas before handlers execute.
- **Comes back in:** [CORS, rate limits, and error shape](../../backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md) — RFC 9457 Problem Details standardizes API error responses across contracts.
- **Comes back in:** [Relational, NoSQL, and encoding](../../backend-development/data-models-auth-and-access/relational-document-and-encoding.md) — Additive backward and forward compatibility rules parallel non-breaking REST schema evolution.
- **Comes back in:** [REST, GraphQL, and gRPC tradeoffs](../../backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs.md) — REST remains the default for public APIs that leverage HTTP caching and OpenAPI contracts.
