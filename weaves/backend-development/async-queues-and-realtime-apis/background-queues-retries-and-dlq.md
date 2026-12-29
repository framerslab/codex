---
id: 972b475a-0c5b-5e5b-92cc-c5137de7a93e
slug: background-queues-retries-and-dlq
title: Queues, retries, and dead letters
summary: While the JavaScript event loop keeps single-process I/O non-blocking, long-running tasks like
  video encoding, PDF exports, or bulk email should be offloaded to **background worker queues** so the
  HTTP endpoint returns...
extractiveSummary: While the JavaScript event loop keeps single-process I/O non-blocking, long-running
  tasks like video encoding, PDF exports, or bulk email should be offloaded to **background worker queues**
  so the HTTP endpoint returns...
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
  - javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks
  - backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Queues, retries, and dead letters

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Async queues and real-time APIs on [Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

While the JavaScript event loop keeps single-process I/O non-blocking, long-running tasks like video encoding, PDF exports, or bulk email should be offloaded to **background worker queues** so the HTTP endpoint returns `202 Accepted` with a status polling URL promptly, following HTTP semantics for asynchronous work while keeping API threads free for interactive users.

## Core Rule

Offload slow work behind `202 Accepted`, publish DB-backed jobs through a transactional outbox, size broker visibility timeouts above worker execution time with post-completion `ACK`s, retry transient errors with capped exponential backoff and jitter, and isolate unrecoverable or exhausted jobs in a monitored DLQ for audited idempotent replay.

## Key Steps

1. Separate permanent errors (bad input or schema failure -> route straight to DLQ) from transient errors (such as HTTP `503` or network timeout -> retry with backoff up to `max_attempts`).
2. Persist an outbox row inside the same SQL transaction as your domain write so the business change and outbox event commit atomically even during a broker outage.
3. Set the queue visibility timeout longer than your worker's job execution timeout so slow jobs are not redelivered while running.
4. Apply full jitter (`Math.random() * Math.min(capMs, baseMs * 2 ** (attempt - 1))` for 1-indexed `attempt`) to every retry delay.
5. Alert on non-zero DLQ depth and provide an audited replay command that inspects failed payloads, verifies the underlying fix, and replays idempotently.

## Watch Out

Publishing to a message broker right after committing SQL (`await db.commit(); await queue.publish(...)`) has a dual-write hole: if the server crashes or the broker times out between those two lines, the database says the order exists yet no fulfillment job ever runs. Equally dangerous is setting a visibility timeout shorter than job runtime (for example, a 30-second timeout on a 60-second job), causing the broker to hand the same running job to a second worker halfway through.

## Diagrams

![Flowchart showing API Handler enqueuing into Job Queue and returning 202 once saved, while Worker either acknowledges Done, retries via Backoff back to Job Queue, or routes to Dead Letter on Max tries or Permanent error.](./assets/diagrams/background-queues-retries-and-dlq-picture-1.svg)

## Connections

- **Interactive lesson:** [Queues, retries, and dead letters on Quarry School](https://quarry.school/courses/backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md)
- **Next in unit:** [Idempotency keys and webhooks](./idempotency-keys-and-webhooks.md)
- **Builds on:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — HTTP 202 Accepted cleanly signals asynchronous background processing to callers.
- **Builds on:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — The transactional outbox commits domain rows and queued jobs atomically in one SQL transaction.
- **Builds on:** [The event loop and Promises](../../javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises.md) — Separating single-process event loop async I/O from multi-process worker queues keeps HTTP responsive.
- **Comes back in:** [Idempotency keys and webhooks](../../backend-development/async-queues-and-realtime-apis/idempotency-keys-and-webhooks.md) — At-least-once queues and webhook retries require idempotent consumers and fast queued handoff.
- **Comes back in:** [Long polling, SSE, and WebSockets](../../backend-development/async-queues-and-realtime-apis/long-polling-sse-and-websockets.md) — Bounded send queues and backpressure protect real-time servers just like bounded worker queues.
