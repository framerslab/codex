---
id: 74f3c97f-a00f-52d4-b36c-0b11ac40d3de
slug: middleware-pipelines-and-validation
title: Middleware pipelines and validation
summary: When an HTTP request arrives at a backend server, it passes through an ordered **middleware pipeline**
  before reaching the route handler and unwinds back through the same layers on the way out.
extractiveSummary: When an HTTP request arrives at a backend server, it passes through an ordered **middleware
  pipeline** before reaching the route handler and unwinds back through the same layers on the way out.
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
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape
  - backend-development/data-models-auth-and-access/password-hashing-and-sessions
  - backend-development/security-observability-and-scaling/api-security-and-testing-pyramids
  - backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Middleware pipelines and validation

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → HTTP semantics and REST API design on [Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/middleware-pipelines-and-validation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When an HTTP request arrives at a backend server, it passes through an ordered **middleware pipeline** before reaching the route handler and unwinds back through the same layers on the way out. Each middleware is a higher-order function that wraps `next()` so cross-cutting work (assigning a `request_id`, enforcing body size limits, checking authentication, timing latency, and logging) runs uniformly across routes without duplicating logic inside individual handlers.

## Core Rule

Order middleware from cheapest global guard to route-specific logic (error boundary -> request ID -> body size limit -> auth -> JSON parsing -> strict schema validator -> handler), and pass only validated allowlisted fields into business logic.

## Key Steps

1. Mount the centralized error-catching wrapper and request-ID generator first so rejected requests carry a traceable `X-Request-Id`.
2. Enforce an explicit byte cap on incoming request bodies (for example, an application-chosen 100 KB cap) before authentication and JSON parsing so oversized payloads are rejected early.
3. Verify the caller's credentials (session cookie or bearer token) and attach the authenticated principal to the request context, returning `401 Unauthorized` on missing or invalid credentials so unauthenticated requests never reach JSON parsing or handlers.
4. Parse the JSON request body after authentication and return `400 Bad Request` on malformed JSON before running route-specific schema validation.
5. Validate every input field's type, range, string length, and allowed key set into a fresh DTO before invoking the route handler.

## Watch Out

In callback-based frameworks (such as Express 4), forgetting `return` on `res.status(401).json(...)` lets execution fall through to `next()`, triggering both unauthorized work and an `ERR_HTTP_HEADERS_SENT` crash. Likewise, skipping `strict()`/unknown-key stripping lets attackers inject privileged fields into `req.body` (mass assignment).

## Diagrams

![Sequence diagram tracing POST /orders from Client through Error+ReqID middleware, Validator, and Handler, then returning 201 with X-Request-Id back to the Client.](./assets/diagrams/middleware-pipelines-and-validation-picture-1.svg)

## Connections

- **Interactive lesson:** [Middleware pipelines and validation on Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/middleware-pipelines-and-validation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md)
- **Previous in unit:** [REST resources, cursors, OpenAPI](./rest-resources-pagination-openapi.md)
- **Next in unit:** [CORS, rate limits, and error shape](./cors-rate-limiting-and-error-shape.md)
- **Builds on:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — Strict runtime validation enforces published OpenAPI schemas before handlers execute.
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Higher-order middleware functions wrap next() so cross-cutting guards run around route handlers.
- **Builds on:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Centralized error-handling middleware catches thrown errors and maps safe status responses.
- **Comes back in:** [CORS, rate limits, and error shape](../../backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md) — Rate limiters run early inside the middleware pipeline before expensive parsing or queries.
- **Comes back in:** [Password hashing and sessions](../../backend-development/data-models-auth-and-access/password-hashing-and-sessions.md) — Session middleware authenticates opaque cookie IDs before validation and handlers run.
- **Comes back in:** [API security and contract tests](../../backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md) — Strict DTO allowlist validation closes mass assignment at the middleware boundary.
- **Comes back in:** [Logs, metrics, traces, tail latency](../../backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency.md) — Correlation request IDs attached by entry middleware link every log line of a request.
