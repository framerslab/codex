---
id: 5f1d4c95-9ae5-5190-b045-4d0a52516e93
slug: fetching-apis-cors-and-failures
title: Fetching APIs, CORS, and failures
summary: The `fetch(url, options)` API sends HTTP requests and resolves to a `Response` object once headers
  arrive.
extractiveSummary: The `fetch(url, options)` API sends HTTP requests and resolves to a `Response` object
  once headers arrive.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - asynchronous-javascript-and-modules
tags:
- asynchronous-javascript-and-modules
- computing
- distilled-summary
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  - javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro
  - backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape
  - react/hooks-async-data-and-stores/async-fetching-and-cancellation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Fetching APIs, CORS, and failures

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Asynchronous JavaScript and modules on [Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The `fetch(url, options)` API sends HTTP requests and resolves to a `Response` object once headers arrive. Because `fetch` rejects only on network errors or aborts and not on HTTP `404` or `500` statuses, callers must check `response.ok`, cancel slow requests with `AbortController`, and respect Cross-Origin Resource Sharing (CORS) server headers.

## Core Rule

Check `if (!res.ok) throw new Error(...)` before calling `res.json()`, pass `{ signal }` from an `AbortController` (or `AbortSignal.timeout(ms)`) for timeouts and cancellation, and resolve CORS blocks by configuring response headers on the server rather than setting `mode: "no-cors"`.

## Key Steps

1. Create an `AbortController` and pass `{ signal: controller.signal }` to `fetch`, or pass `{ signal: AbortSignal.timeout(5000) }` directly for a timeout without a separate controller.
2. Await `const res = await fetch(url, { signal })` and immediately test `if (!res.ok) throw new Error("HTTP " + res.status)` before reading the response body.
3. Parse the body once by returning `res.json()` from your `async` helper (as `getJson` does below) or awaiting `res.json()`, and wrap the caller's `await` (or the whole `fetch` and `res.json()` sequence) in a `try`/`catch` block so network errors, aborts, thrown HTTP status errors, and malformed JSON all flow into `catch`.
4. If a cross-origin request fails with a CORS error in DevTools, verify the server's `Access-Control-Allow-Origin` and `OPTIONS` preflight headers.

## Watch Out

Assuming `try { const res = await fetch(url); } catch (e)` catches `404` or `500` responses is a frequent `fetch` mistake: HTTP error responses resolve the promise with `res.ok === false`. Setting `mode: "no-cors"` does not resolve a CORS block either: it returns an opaque response whose status and body script code cannot read.

## Diagrams

![Sequence diagram showing Script calling fetch(url, { signal }), Browser sending GET with Origin to API Server, API Server returning a success status with ACAO header, and Browser delivering Response ok=true to Script.](./assets/diagrams/fetching-apis-cors-and-failures-picture-1.svg)

## Connections

- **Interactive lesson:** [Fetching APIs, CORS, and failures on Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md)
- **Previous in unit:** [Async, await, and parallel work](./async-await-and-parallel-requests.md)
- **Next in unit:** [ES modules and testing basics](./es-modules-and-testing-basics.md)
- **Builds on:** [Async, await, and parallel work](../../javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md) — Awaiting asynchronous promises inside try/catch
- **Builds on:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — Encoding request payloads with JSON.stringify
- **Comes back in:** [Static types with TypeScript](../../javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md) — Validating external JSON returned by fetch at runtime boundaries
- **Comes back in:** [CORS, rate limits, and error shape](../../backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md) — Cross-origin browser fetch calls require matching CORS preflight and Access-Control-Allow-Origin headers.
- **Comes back in:** [Async fetching and cancellation](../../react/hooks-async-data-and-stores/async-fetching-and-cancellation.md) — Checking response.ok because fetch resolves normally on HTTP 404 and 500 statuses
