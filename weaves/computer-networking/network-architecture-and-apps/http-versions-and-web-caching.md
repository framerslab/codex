---
id: 1be60b42-d096-5ff7-b467-1fa21c12ff72
slug: http-versions-and-web-caching
title: HTTP/1.1, HTTP/2, HTTP/3, and CDNs
summary: '**HTTP** is a stateless request-response application protocol carrying methods (`GET`, `POST`,
  `HEAD`), headers, and status codes (`200`, `304`, `404`, `503`) between browsers and servers.'
extractiveSummary: '**HTTP** is a stateless request-response application protocol carrying methods (`GET`,
  `POST`, `HEAD`), headers, and status codes (`200`, `304`, `404`, `503`) between browsers and servers.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-networking
  - network-architecture-and-apps
tags:
- computer-networking
- computing
- distilled-summary
- network-architecture-and-apps
- quarry-school
relationships:
  prerequisites: &id001
  - computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# HTTP/1.1, HTTP/2, HTTP/3, and CDNs

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Network architecture and applications on [Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/http-versions-and-web-caching/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/http-versions-and-web-caching.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**HTTP** is a stateless request-response application protocol carrying methods (`GET`, `POST`, `HEAD`), headers, and status codes (`200`, `304`, `404`, `503`) between browsers and servers. Because HTTP keeps no protocol-level memory between requests, web applications track signed-in sessions by carrying a session token in a header such as `Cookie` or `Authorization` on every request. While HTTP/1.1 reuses persistent TCP connections sequentially, **HTTP/2** multiplexes binary streams over one TCP connection, and **HTTP/3** moves onto UDP-based **QUIC**, which orders data independently per stream so missing data on one stream does not block unaffected streams, while **CDNs** cache responses near users.

## Core Rule

Use HTTP/2 or HTTP/3 to multiplex requests over one connection, use QUIC (HTTP/3) to avoid cross-stream blocking from missing stream data (a lost packet can carry data for multiple streams and delay each of those streams, while unaffected streams continue), and control CDN caching with `Cache-Control` and `ETag`.

## Key Steps

1. Inspect HTTP response status classes: `2xx` success, `3xx` redirect or cache revalidation (`304`), `4xx` client error, and `5xx` server error.
2. Distinguish HTTP/1.1 (text messages, one response in flight per connection) from HTTP/2 (binary framed streams over one TCP connection) and HTTP/3 (independent streams over QUIC/UDP).
3. Inspect `Cache-Control`, `ETag`, and `Age` response headers (using `curl -i --http2` for a full `GET` or `curl -I` for headers only); `Age` estimates seconds since generation or last successful validation at the origin.
4. Send a conditional `GET` request with `If-None-Match` to revalidate a cached asset and avoid redownloading an unchanged body.

## Watch Out

Do not assume HTTP/2 removes all head-of-line blocking: HTTP/2 removes application-layer request blocking from HTTP/1.1, but because every HTTP/2 stream shares one ordered TCP connection, a TCP gap blocks delivery of later bytes on the connection and can delay any stream waiting for those bytes until TCP retransmits it, which is why HTTP/3 moved to QUIC over UDP.

## Diagrams

![Sequence diagram with Browser, CDN Edge, and Origin: Browser sends GET /app.js to CDN Edge; CDN Edge sends a conditional GET /app.js carrying If-None-Match with the cached ETag to Origin; Origin replies 304 Not Modified; CDN Edge returns 200 OK (cached) to Browser.](./assets/diagrams/http-versions-and-web-caching-picture-1.svg)

## Connections

- **Interactive lesson:** [HTTP/1.1, HTTP/2, HTTP/3, and CDNs on Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/http-versions-and-web-caching/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/http-versions-and-web-caching.md)
- **Previous in unit:** [Delay, loss, throughput, and BDP](./delay-loss-throughput-and-bdp.md)
- **Next in unit:** [DNS hierarchy, records, and sockets](./dns-hierarchy-records-and-sockets.md)
- **Builds on:** [Delay, loss, throughput, and BDP](../../computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md) — Every millisecond of RTT multiplies across web assets, motivating persistent connections, HTTP/2 multiplexing, HTTP/3, and edge CDNs.
- **Comes back in:** [DNS hierarchy, records, and sockets](../../computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets.md) — Every web request begins by resolving the server hostname through DNS before opening a transport socket.
