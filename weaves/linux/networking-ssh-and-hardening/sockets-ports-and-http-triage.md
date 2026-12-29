---
id: 38f40706-28b4-5f7f-97fd-52f1fb06d3d6
slug: sockets-ports-and-http-triage
title: Sockets, ports, ss, and curl triage
summary: Network services on Linux communicate through **sockets** bound to an IP address and a 16-bit
  TCP or UDP **port** (such as `22` for SSH, `80` for HTTP, or `443` for HTTPS).
extractiveSummary: Network services on Linux communicate through **sockets** bound to an IP address and
  a 16-bit TCP or UDP **port** (such as `22` for SSH, `80` for HTTP, or `443` for HTTPS).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - networking-ssh-and-hardening
tags:
- computing
- distilled-summary
- linux
- networking-ssh-and-hardening
- quarry-school
relationships:
  prerequisites: &id001
  - linux/networking-ssh-and-hardening/interfaces-routing-and-dns
  - linux/processes-services-and-packages/process-lifecycle-and-monitoring
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls
  - backend-development/http-and-rest-api-design/http-anatomy-methods-and-status
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Sockets, ports, ss, and curl triage

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Networking, SSH, and hardening on [Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/sockets-ports-and-http-triage/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Network services on Linux communicate through **sockets** bound to an IP address and a 16-bit TCP or UDP **port** (such as `22` for SSH, `80` for HTTP, or `443` for HTTPS). `ss` maps listening sockets to their owning **PIDs**, and `curl` inspects HTTP headers, status codes, and TLS handshakes.

## Core Rule

Run `sudo ss -tulnp` (with `sudo` so PIDs are visible) to verify both the **bind address** (`127.0.0.1` vs `0.0.0.0`) and owning PID, and use `curl -fsS` in automation so `curl` normally returns exit code `22` for HTTP 4xx and 5xx responses (with exceptions possible during authentication, such as certain `401` or `407` responses).

## Key Steps

1. Run `sudo ss -tulnp` (using `sudo` so `ss` has permission to read other users' socket-to-PID metadata under `/proc`) and inspect the `Local Address` column to distinguish loopback-only (`127.0.0.1`) binds from wildcard (`0.0.0.0` or `[::]`) binds.
2. Find the listening process holding a specific port (such as 8080) with `sudo ss -ltnp 'sport = :8080'` or `sudo lsof -nP -iTCP:8080 -sTCP:LISTEN`.
3. Test an endpoint locally before blaming a firewall: `curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8080/health`.
4. Inspect DNS, TCP handshake, TLS certificate dates, and HTTP response headers together with `curl -Iv https://example.com`.
5. Combine `-f`, `-s`, and `-S` in Bash health-check scripts (`curl -fsS http://127.0.0.1:8080/health`) to suppress progress meters while printing error messages on stderr and flagging HTTP failures.

## Watch Out

Using `curl -f` (`--fail`) while interactively debugging an HTTP `400` or `500` error suppresses the server's error response body, hiding diagnostic details; reserve `-fsS` for pass/fail scripts and drop `-f` (for example using `curl -v` without `-I`) when you need to read the response body.

## Diagrams

![Labeled schematic of a TCP packet header and payload.](./assets/diagrams/sockets-ports-and-http-triage-picture-1.svg)

## Connections

- **Interactive lesson:** [Sockets, ports, ss, and curl triage on Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/sockets-ports-and-http-triage/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md)
- **Previous in unit:** [Interfaces, routing, and DNS tools](./interfaces-routing-and-dns.md)
- **Next in unit:** [SSH keys, tunnels, ufw, nftables](./ssh-keys-tunnels-and-firewalls.md)
- **Builds on:** [Interfaces, routing, and DNS tools](../../linux/networking-ssh-and-hardening/interfaces-routing-and-dns.md) — Diagnosing an HTTP endpoint traces DNS lookup, TCP routing, TLS handshake, and response headers.
- **Builds on:** [Processes, fork/exec, and monitoring](../../linux/processes-services-and-packages/process-lifecycle-and-monitoring.md) — ss -tulnp links every listening socket directly back to its owning Linux process PID.
- **Comes back in:** [SSH keys, tunnels, ufw, nftables](../../linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls.md) — SSH local tunnels connect securely to services bound only to a remote host's 127.0.0.1 loopback.
- **Comes back in:** [HTTP anatomy, methods, and status](../../backend-development/http-and-rest-api-design/http-anatomy-methods-and-status.md) — curl -v and ss -tulnp inspect live HTTP headers, status codes, TLS handshakes, and listening sockets.
