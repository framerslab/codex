---
id: 2156f3b4-d188-50f2-ab56-6cb7fd270297
slug: long-polling-sse-and-websockets
title: Long polling, SSE, and WebSockets
summary: Standard HTTP request-response requires the client to ask for updates.
extractiveSummary: Standard HTTP request-response requires the client to ask for updates.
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
  - backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks
  - backend-development/http-and-rest-api-design/http-anatomy-methods-and-status
  - backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq
  - backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/async-queues-and-realtime-apis/rest-graphql-and-grpc-tradeoffs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Long polling, SSE, and WebSockets

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Async queues and real-time APIs on [Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Standard HTTP request-response requires the client to ask for updates. When applications need live feeds (chat, build logs, stock tickers, or LLM token streams), backends choose among three push mechanisms: **long polling** (hold a normal HTTP request open until new data or timeout, then reconnect), **Server-Sent Events (SSE)** (`Content-Type: text/event-stream`, unidirectional server-to-client streaming over standard HTTP where browsers automatically reconnect and send `Last-Event-ID`), and **WebSockets** (full-duplex bidirectional framing over one persistent TCP connection).

## Core Rule

Use SSE (`text/event-stream` with `id:` and `Last-Event-ID`) for one-way server push and WebSockets (`101 Switching Protocols` on HTTP/1.1, or extended `CONNECT` with `2xx` on HTTP/2) for bidirectional messaging; authenticate before upgrade, enforce heartbeats, cap per-connection send queues for backpressure, and jitter client reconnects.

## Key Steps

1. Choose SSE over WebSockets whenever clients only need server push plus occasional normal HTTP `POST` writes.
2. Include an explicit `id:` field on every SSE event and honor the browser's `Last-Event-ID` header on reconnect so the server replays missed events.
3. Authenticate the caller during the initial HTTP upgrade handshake, and validate the `Origin` header on cookie-authenticated WebSockets to mitigate cross-site WebSocket hijacking.
4. Check whether `bufferedAmount + pendingBytes` would exceed a strict per-socket byte threshold before writing; drop non-critical updates or close the stalled socket (and cap total concurrent connections).
5. Fan out messages across multiple stateless backend replicas through a shared pub/sub bus (such as Redis Pub/Sub or NATS).

## Watch Out

Browser `WebSocket` upgrades automatically send ambient cookies without running a CORS preflight. If your server skips checking the `Origin` header on upgrade, a malicious website can open an authenticated WebSocket to your API (**Cross-Site WebSocket Hijacking**). Also avoid storing room subscriptions only in one process's RAM once you run 2+ server replicas, because users on Pod A will never receive messages published on Pod B.

## Diagrams

![Sequence diagram of Client sending GET /ws Upgrade to RealtimeAPI, receiving 101 Switching Protocols, exchanging bidirectional frames, and completing a Ping/Pong liveness heartbeat.](./assets/diagrams/long-polling-sse-and-websockets-picture-1.svg)

## Connections

- **Interactive lesson:** [Long polling, SSE, and WebSockets on Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets.md)
- **Previous in unit:** [Idempotency keys and webhooks](./idempotency-keys-and-webhooks.md)
- **Next in unit:** [REST, GraphQL, and gRPC tradeoffs](./rest-graphql-and-grpc-tradeoffs.md)
- **Builds on:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — WebSockets bootstrap from HTTP GET Upgrade headers and 101 Switching Protocols.
- **Builds on:** [Queues, retries, and dead letters](../../backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md) — Bounded send queues and backpressure protect real-time servers just like bounded worker queues.
- **Builds on:** [CORS, rate limits, and error shape](../../backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md) — Because browser WebSocket upgrades skip CORS preflights while sending cookies, servers must explicitly validate the Origin header.
