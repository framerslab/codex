---
id: 8ebffe95-6168-54a7-88d2-7b4620e6bd14
slug: http-anatomy-methods-and-status
title: HTTP anatomy, methods, and status
summary: HTTP is a stateless request-response protocol where clients send a **method**, target URI, headers,
  and optional body, and servers answer with a **status code**, headers, and optional representation.
extractiveSummary: HTTP is a stateless request-response protocol where clients send a **method**, target
  URI, headers, and optional body, and servers answer with a **status code**, headers, and optional representation.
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
  - linux/networking-ssh-and-hardening/sockets-ports-and-http-triage
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
  - backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns
  - backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq
  - backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks
  - backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# HTTP anatomy, methods, and status

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → HTTP semantics and REST API design on [Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/http-anatomy-methods-and-status/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

HTTP is a stateless request-response protocol where clients send a **method**, target URI, headers, and optional body, and servers answer with a **status code**, headers, and optional representation. HTTP/1.1 and HTTP/2 messages ride over a reliable TCP byte stream where sequence numbers, acknowledgment numbers, and control flags deliver ordered bytes between ports, whereas HTTP/3 runs over QUIC on UDP.

## Core Rule

Use `GET` for retrieval without a requested state change, `PUT` for full idempotent replacement at a known URI, `POST` to ask the target resource to process the request (HTTP does not guarantee `POST` idempotency at the method level, though a particular `POST` operation can be idempotent by design and server-enforced deduplication prevents duplicate processing on retries of an otherwise non-idempotent operation), `DELETE` for idempotent removal, and accurate `1xx` through `5xx` status codes paired with `Content-Type` headers on responses that carry a body.

## Key Steps

1. Pick the HTTP method by safety and idempotency first: retrieval without a requested state change uses `GET`, full replacement at `/items/{id}` uses `PUT`, and server-assigned creation on `/items` uses `POST`.
2. Return `201 Created` with a `Location` header when creating a new resource, or `204 No Content` with no body on delete.
3. Distinguish authentication (`401 Unauthorized`, missing or invalid credentials) from authorization (`403 Forbidden`, authenticated caller lacks permission).
4. Declare `Content-Type: application/json` on JSON requests and on responses that carry a JSON body (omit it on bodyless responses like `204 No Content`), and check `Accept` when serving multiple formats.
5. Probe real HTTP exchanges from a terminal using `curl -i` to verify exact wire headers and status lines.

## Watch Out

Two common API mistakes break HTTP clients and intermediaries: performing state-changing work on `GET` (such as `GET /orders/42/cancel`, which link prefetchers or crawlers can trigger unintentionally), and returning `200 OK` with `{"ok": false, "error": "..."}` in the body, which blinds monitoring tools, retries, and HTTP caches to actual `4xx`/`5xx` failures.

## Diagrams

![TCP header schematic with six callouts: client port, API port, ordered sequence bytes, SYN/ACK flags, flow window, and TCP payload carrying HTTP stream bytes.](./assets/diagrams/http-anatomy-methods-and-status-picture-1.svg)

## Connections

- **Interactive lesson:** [HTTP anatomy, methods, and status on Quarry School](https://quarry.school/courses/backend-development/http-and-rest-api-design/http-anatomy-methods-and-status/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md)
- **Next in unit:** [REST resources, cursors, OpenAPI](./rest-resources-pagination-openapi.md)
- **Builds on:** [Sockets, ports, ss, and curl triage](../../linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md) — curl -v and ss -tulnp inspect live HTTP headers, status codes, TLS handshakes, and listening sockets.
- **Comes back in:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — REST resource modeling pairs plural noun URIs with standard HTTP methods and status codes.
- **Comes back in:** [HTTP caching, ETags, and CDNs](../../backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns.md) — HTTP Cache-Control, ETag, Vary, and 304 Not Modified semantics govern safe GET caching.
- **Comes back in:** [Queues, retries, and dead letters](../../backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md) — HTTP 202 Accepted cleanly signals asynchronous background processing to callers.
- **Comes back in:** [Idempotency keys and webhooks](../../backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks.md) — Idempotency-Key headers add retry safety to non-idempotent POST creation endpoints.
- **Comes back in:** [Long polling, SSE, and WebSockets](../../backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets.md) — WebSockets bootstrap from HTTP GET Upgrade headers and 101 Switching Protocols.
