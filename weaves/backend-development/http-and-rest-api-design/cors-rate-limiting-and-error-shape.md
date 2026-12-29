---
id: ad39a68e-8a95-5d31-b423-c1ca3afd7c63
slug: cors-rate-limiting-and-error-shape
title: CORS, rate limits, and error shape
summary: Browser `fetch` calls to another origin trigger a **CORS** preflight `OPTIONS` request, and missing
  `Access-Control-Allow-Origin` headers block the browser from reading the response.
extractiveSummary: Browser `fetch` calls to another origin trigger a **CORS** preflight `OPTIONS` request,
  and missing `Access-Control-Allow-Origin` headers block the browser from reading the response.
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
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns
  - backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# CORS, rate limits, and error shape

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → HTTP semantics and REST API design on [Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Browser `fetch` calls to another origin trigger a **CORS** preflight `OPTIONS` request, and missing `Access-Control-Allow-Origin` headers block the browser from reading the response. CORS is enforced by browsers (not `curl` or server-to-server clients): servers must compare the incoming `Origin` against an exact allowlist, emit `Vary: Origin` (so shared caches partition stored responses by requesting origin instead of serving one origin's `Access-Control-Allow-Origin` header to another), and never pair `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true` because browsers require an explicit matching origin whenever credentials are included.

## Core Rule

Allowlist exact CORS origins with `Vary: Origin`, enforce token-bucket or sliding-window rate limits returning `429` (optionally with `Retry-After`), and adopt RFC 9457 `application/problem+json` as a consistent API convention for structured `4xx` and `5xx` error responses.

## Key Steps

1. Place one centralized error-serialization middleware at the outermost layer of the request pipeline (wrapping downstream auth, rate-limit, validation, and route handlers) so caught validation, quota, and unhandled server faults serialize into consistent `application/problem+json` payloads while omitting internal stack traces or secrets from `detail` in production responses.
2. Validate the request's `Origin` header against an explicit configuration allowlist and echo only that matched origin plus `Vary: Origin`.
3. Handle `OPTIONS` preflight requests by returning `204 No Content` with `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`, `Access-Control-Max-Age`, and `Access-Control-Allow-Credentials: true` when the cross-origin request includes credentials.
4. Track token-bucket state per user or API key (and per IP on unauthenticated routes) using atomic increments or Lua scripts in shared storage.
5. Return `429 Too Many Requests` when tokens are insufficient, optionally attaching `Retry-After` in integer seconds (or an HTTP-date).

## Watch Out

Reflecting any incoming `Origin` header verbatim (`res.setHeader("Access-Control-Allow-Origin", req.headers.origin)`) alongside `Access-Control-Allow-Credentials: true` lets any malicious website read authenticated user responses from the browser. Also remember CORS never replaces server-side authentication because non-browser clients ignore CORS headers completely.

## Diagrams

![Vega-Lite line chart plotting remaining tokens dropping to empty during a burst and then refilling linearly back to full capacity.](./assets/diagrams/cors-rate-limiting-and-error-shape-picture-1.svg)

## Connections

- **Interactive lesson:** [CORS, rate limits, and error shape on Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md)
- **Previous in unit:** [Middleware pipelines and validation](./middleware-pipelines-and-validation.md)
- **Builds on:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Rate limiters run early inside the middleware pipeline before expensive parsing or queries.
- **Builds on:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — RFC 9457 Problem Details standardizes API error responses across contracts.
- **Builds on:** [Fetching APIs, CORS, and failures](../../javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md) — Cross-origin browser fetch calls require matching CORS preflight and Access-Control-Allow-Origin headers.
- **Comes back in:** [HTTP caching, ETags, and CDNs](../../backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns.md) — Emitting Vary: Origin alongside allowlisted CORS responses prevents shared caches from serving one origin's headers to another.
- **Comes back in:** [Long polling, SSE, and WebSockets](../../backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets.md) — Because browser WebSocket upgrades skip CORS preflights while sending cookies, servers must explicitly validate the Origin header.
