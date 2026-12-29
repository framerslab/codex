---
id: 9cab1a41-621f-5dbd-b7c5-327027bdca32
slug: idempotency-keys-and-webhooks
title: Idempotency keys and webhooks
summary: Because at-least-once queues and network retries inevitably deliver duplicate requests, mutating
  endpoints and webhook receivers rely on **idempotency keys** to apply each effect at most once.
extractiveSummary: Because at-least-once queues and network retries inevitably deliver duplicate requests,
  mutating endpoints and webhook receivers rely on **idempotency keys** to apply each effect at most once.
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
  - backend-development/http-and-rest-api-design/http-anatomy-methods-and-status
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
  - backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Idempotency keys and webhooks

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Async queues and real-time APIs on [Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Because at-least-once queues and network retries inevitably deliver duplicate requests, mutating endpoints and webhook receivers rely on **idempotency keys** to apply each effect at most once. `POST` endpoints are not naturally idempotent under HTTP, so APIs accept a client-generated `Idempotency-Key` header (typically a UUID) and bind it atomically to the request fingerprint (SHA-256 of method, path, and body) and stored response.

## Core Rule

Store `(scope, idempotency_key)` with a unique constraint and payload hash, replay saved responses on matching retries, reject mismatched payloads on reused keys, and verify raw-body HMAC signatures plus timestamps before deduplicating and queuing incoming webhooks.

## Key Steps

1. Scope idempotency keys by `(tenant_id, key)` with a unique index so one tenant cannot collide with or read another tenant's cached response.
2. Compute a SHA-256 fingerprint over the HTTP method, target path, and canonical request body (or over the canonical body alone when the key store is already scoped to one fixed endpoint) and compare it on key hit so reusing a key with different parameters returns `422` instead of replaying the earlier response.
3. Set a bounded retention TTL on idempotency records (for example 24 to 72 hours) so storage stays bounded while covering expected client retry windows.
4. For incoming webhooks, first verify that the signed timestamp falls within your allowed tolerance window (for example `abs(now - timestamp) <= 300s`, returning `400` if out of window), then preserve the exact raw request body bytes before JSON parsing to assemble the provider-defined signing input (for example, `timestamp + "." + rawBody`), compute HMAC-SHA256, validate decoded signature format and length, and compare in constant time (returning `401` on mismatch).
5. Only after both timestamp and HMAC checks pass, insert `webhook_event_id` (`INSERT INTO events (id) VALUES ($1) ON CONFLICT (id) DO NOTHING RETURNING id`) inside a transaction: only when the insert adds a new event ID, write the outbox record or durable enqueue in that durable acceptance path before answering `200 OK`; if no row is inserted (an already-accepted duplicate), answer `200 OK` without queuing the work again; and if durable acceptance fails, roll back and return `5xx` so the sender retries.

## Watch Out

Computing the webhook HMAC signature over `JSON.stringify(req.body)` instead of the raw HTTP request bytes breaks whenever key order, whitespace, or Unicode escaping differs from the sender's wire payload. Likewise, forgetting to return `200 OK` on an already-processed duplicate webhook event causes the sender to keep retrying it until it disables your webhook endpoint.

## Diagrams

![Sequence diagram showing Client sending POST /charges with Key K1, PaymentAPI recording K1 plus hash and saving 201 ch_99, and on retry looking up K1 and verifying the payload hash before either replaying cached 201 ch_99 on match or returning 422 on mismatch.](./assets/diagrams/idempotency-keys-and-webhooks-picture-1.svg)

## Connections

- **Interactive lesson:** [Idempotency keys and webhooks on Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks.md)
- **Previous in unit:** [Queues, retries, and dead letters](./background-queues-retries-and-dlq.md)
- **Next in unit:** [Long polling, SSE, and WebSockets](./long-polling-sse-and-websockets.md)
- **Builds on:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — Idempotency-Key headers add retry safety to non-idempotent POST creation endpoints.
- **Builds on:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — Storing the idempotency key in the same SQL transaction as state updates provides atomic deduplication.
- **Builds on:** [Queues, retries, and dead letters](../../backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md) — At-least-once queues and webhook retries require idempotent consumers and fast queued handoff.
