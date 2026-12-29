---
id: 07e7908f-bdd6-51a8-b1ab-b851291eba62
slug: dns-hierarchy-records-and-sockets
title: DNS hierarchy, records, and sockets
summary: The **Domain Name System (DNS)** is a hierarchical distributed database translating human-readable
  domain names into IP addresses and mail targets using cached resource records (`A`, `AAAA`, `CNAME`,
  `NS`, `MX`).
extractiveSummary: The **Domain Name System (DNS)** is a hierarchical distributed database translating
  human-readable domain names into IP addresses and mail targets using cached resource records (`A`, `AAAA`,
  `CNAME`, `NS`, `MX`).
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
  - computer-networking/network-architecture-and-apps/http-versions-and-web-caching
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# DNS hierarchy, records, and sockets

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Network architecture and applications on [Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **Domain Name System (DNS)** is a hierarchical distributed database translating human-readable domain names into IP addresses and mail targets using cached resource records (`A`, `AAAA`, `CNAME`, `NS`, `MX`). Once a client resolves an IP address, application code opens a **socket** through the operating system (`connect` on clients; `bind`, `listen`, and `accept` on servers) to exchange bytes across the network.

## Core Rule

DNS delegates authority over zones from root to TLD to authoritative servers, and a recursive resolver follows referrals by querying those servers iteratively and can reuse cached records for up to their TTL (and may evict them sooner); clients then pass the resolved IP and port to `connect()` while TCP servers call `socket()`, `bind()`, `listen()`, and `accept()`.

## Key Steps

1. Trace a full uncached lookup from root servers to TLD to authoritative server using `dig +trace example.org`.
2. Match record types to tasks: `A` for IPv4, `AAAA` for IPv6, `CNAME` for hostname aliases, `NS` for zone delegation, and `MX` for mail routing.
3. Check the remaining cache lifetime by reading the TTL column (in seconds) returned by `dig`.
4. Follow the TCP server socket lifecycle in exact order: `socket()` -> `bind()` -> `listen()` -> `accept()`, returning a new per-client connection socket while the listening socket stays open.

## Watch Out

Never place a `CNAME` record at a zone apex (like `example.org` itself): RFC 1034/1035 forbids a `CNAME` from coexisting with other records at the same name, and every zone apex must hold `SOA` and `NS` records. Also remember that lowering a DNS record's TTL takes effect only after the old TTL expires from existing caches, so lower TTL well before a migration.

## Diagrams

![Sequence diagram with Client, Resolver, Root DNS, TLD .org, and Auth DNS: Client sends a recursive query to Resolver; Resolver queries Root DNS and receives a referral to TLD .org; Resolver queries TLD .org and receives a referral to Auth DNS; Resolver queries Auth DNS, receives the A record, and returns the cached A record to Client.](./assets/diagrams/dns-hierarchy-records-and-sockets-picture-1.svg)

## Connections

- **Interactive lesson:** [DNS hierarchy, records, and sockets on Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets.md)
- **Previous in unit:** [HTTP/1.1, HTTP/2, HTTP/3, and CDNs](./http-versions-and-web-caching.md)
- **Builds on:** [HTTP/1.1, HTTP/2, HTTP/3, and CDNs](../../computer-networking/network-architecture-and-apps/http-versions-and-web-caching.md) — Every web request begins by resolving the server hostname through DNS before opening a transport socket.
- **Comes back in:** [Ports, multiplexing, and UDP](../../computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp.md) — Transport port numbers demultiplex packets to the specific UDP or TCP socket bound by DNS, HTTP, or QUIC applications.
