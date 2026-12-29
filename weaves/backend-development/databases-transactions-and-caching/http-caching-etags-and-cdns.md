---
id: 8c459c8d-cf0b-5a82-a9c9-ad1a7f156ec6
slug: http-caching-etags-and-cdns
title: HTTP caching, ETags, and CDNs
summary: HTTP response headers (`Cache-Control`, `ETag`, and `Vary`) tell browsers and **CDN edge nodes**
  whether a `GET` response may be stored, when a stored response becomes stale, and how to revalidate
  it with `304 Not...
extractiveSummary: HTTP response headers (`Cache-Control`, `ETag`, and `Vary`) tell browsers and **CDN
  edge nodes** whether a `GET` response may be stored, when a stored response becomes stale, and how to
  revalidate it with `304 Not...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - databases-transactions-and-caching
tags:
- backend-development
- computing
- databases-transactions-and-caching
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
  - backend-development/http-and-rest-api-design/http-anatomy-methods-and-status
  - backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/databases-transactions-and-caching/redis-caching-and-stampedes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# HTTP caching, ETags, and CDNs

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Databases, transactions, and caching on [Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

HTTP response headers (`Cache-Control`, `ETag`, and `Vary`) tell browsers and **CDN edge nodes** whether a `GET` response may be stored, when a stored response becomes stale, and how to revalidate it with `304 Not Modified`. When a browser or CDN edge serves a fresh cached response, the request is answered from that cache rather than forwarded to the origin server.

## Core Rule

Set `Cache-Control: no-store` or `private, no-cache` on user-specific authenticated endpoints; use `public, max-age=..., s-maxage=...` with `ETag` (and `Vary` whenever request headers affect representation selection) only on genuinely shared representations (even when requests carry an `Authorization` header), and use fingerprinted filenames with `immutable` for static assets.

## Key Steps

1. Classify each route with an appropriate caching policy, such as immutable static (`public, max-age=31536000, immutable`), shared dynamic (for example `public, s-maxage=60, stale-while-revalidate=30`), or private (`private, no-cache` or `no-store`).
2. Select the negotiated representation first and emit `Vary: Accept-Encoding` (and `Vary: Origin` when reflecting allowlisted CORS origins) so compliant shared caches partition entries by those request headers.
3. Compute a deterministic `ETag` for that specific representation (distinct strong ETags for byte-distinct encodings) and compare `req.headers["if-none-match"]` using weak comparison before serializing large payloads.
4. Return `304 Not Modified` with an empty body and the applicable `ETag`, `Cache-Control`, and `Vary` headers on a match (or `200 OK` with the selected representation on a mismatch).
5. Verify live `GET` cache headers with `curl -sD - -o /dev/null` (avoiding `-I`, which sends `HEAD` instead of `GET`) before enabling CDN caching on any API path.

## Watch Out

Two high-severity caching mistakes happen frequently: assuming `Cache-Control: no-cache` prevents storage (it permits storage as long as the cache revalidates; use `no-store` for sensitive data), and omitting `Vary` when responses differ by request headers such as `Accept-Encoding` or `Accept-Language`, which lets a shared cache serve one variant to clients expecting another. When checking `GET` headers with `curl -sD - -o /dev/null`, confirm user-specific authenticated routes send `private, no-cache` or `no-store` (never `public`) and that any header-dependent representation lists every varying request header in `Vary`.

## Diagrams

![Sequence diagram showing Client fetching /catalog via CDN Edge, which misses and queries OriginAPI; OriginAPI returns 200 with ETag "v42" to CDN Edge, which forwards it to Client (example s-maxage=60); Client later revalidates with If-None-Match "v42" through CDN Edge to OriginAPI and receives 304 Not Modified.](./assets/diagrams/http-caching-etags-and-cdns-picture-1.svg)

## Connections

- **Interactive lesson:** [HTTP caching, ETags, and CDNs on Quarry School](https://quarry.school/courses/backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/databases-transactions-and-caching/http-caching-etags-and-cdns.md)
- **Previous in unit:** [Transactions, locks, migrations](./transactions-isolation-migrations.md)
- **Next in unit:** [Redis cache-aside and stampedes](./redis-caching-and-stampedes.md)
- **Builds on:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — HTTP Cache-Control, ETag, Vary, and 304 Not Modified semantics govern safe GET caching.
- **Builds on:** [CORS, rate limits, and error shape](../../backend-development/http-and-rest-api-design/cors-rate-limiting-and-error-shape.md) — Emitting Vary: Origin alongside allowlisted CORS responses prevents shared caches from serving one origin's headers to another.
- **Comes back in:** [Redis cache-aside and stampedes](../../backend-development/databases-transactions-and-caching/redis-caching-and-stampedes.md) — Server-side Redis caching complements public HTTP edge caching for fine-grained authenticated data.
