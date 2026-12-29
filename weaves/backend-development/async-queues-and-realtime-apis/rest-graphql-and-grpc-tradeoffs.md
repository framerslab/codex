---
id: 023fad42-fe55-526a-a0b7-e83da1bc401c
slug: rest-graphql-and-grpc-tradeoffs
title: REST, GraphQL, and gRPC tradeoffs
summary: No single API style wins every workload.
extractiveSummary: No single API style wins every workload.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - async-queues-and-realtime-apis
tags:
- async-queues-and-realtime-apis
- backend-development
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
  - backend-development/data-models-auth-and-access/relational-document-and-encoding
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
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

# REST, GraphQL, and gRPC tradeoffs

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Async queues and real-time APIs on [Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

No single API style wins every workload. **REST** excels for public APIs that benefit from standard HTTP caching, clear noun resources, and OpenAPI tooling. Standard HTTP clients (browsers, `curl`, CDNs, and partner webhooks) understand REST out of the box without special runtime libraries.

## Core Rule

Use REST + OpenAPI as the default for public and cacheable HTTP APIs, GraphQL when diverse UI clients query deeply connected graphs (guarded by depth/cost limits and DataLoader batching), and gRPC + Protobuf for high-throughput internal microservice RPCs and streaming.

## Key Steps

1. Start public developer APIs with REST so `curl`, browsers, and CDN caches work natively with zero extra SDK overhead.
2. If adopting GraphQL, add a per-request DataLoader to batch child lookups into `WHERE id = ANY($1)` and cap maximum query depth (an application-chosen cap such as depth <= 6) and node cost.
3. Disable GraphQL schema introspection in production if the schema is private, and inspect the JSON `errors` array in monitoring rather than relying on HTTP `200 OK` alone.
4. Use gRPC with `.proto` service contracts and explicit per-call deadlines (`context.WithTimeout` or deadline metadata) for internal service meshes requiring binary framing or streaming.
5. Avoid mixing all three styles unnecessarily in one small team; introduce a second style only when concrete workload limits justify the operational cost.

## Watch Out

Deploying GraphQL without depth/complexity limits lets a short cyclic query (`user { friends { friends { friends ... } } }`) trigger exponential database fan-out and exhaust database or worker resources. Similarly, sharing one DataLoader instance globally across requests leaks User A's cached private records into User B's query; always instantiate DataLoader fresh per HTTP request.

## Diagrams

![Table contrasting REST / OpenAPI (HTTP + JSON, Public and CDN), GraphQL (POST/GET->JSON: POST typically carries a JSON body, GET carries query parameters in the URL, and both typically receive JSON responses; Complex UI read), and gRPC (HTTP/2 + Proto, Internal RPC).](./assets/diagrams/rest-graphql-and-grpc-tradeoffs-picture-1.svg)

## Connections

- **Interactive lesson:** [REST, GraphQL, and gRPC tradeoffs on Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs.md)
- **Previous in unit:** [Long polling, SSE, and WebSockets](./long-polling-sse-and-websockets.md)
- **Builds on:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — REST remains the default for public APIs that leverage HTTP caching and OpenAPI contracts.
- **Builds on:** [Relational, NoSQL, and encoding](../../backend-development/data-models-auth-and-access/relational-document-and-encoding.md) — gRPC builds on compact Protocol Buffers encoding and HTTP/2 for internal RPC performance.
- **Builds on:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — GraphQL DataLoader batching solves the N+1 SQL query trap inside nested resolvers.
