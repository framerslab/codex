---
id: c477fd4a-5f96-5cf6-9ad6-30624ce8177f
slug: tcp-headers-handshake-and-teardown
title: TCP headers, handshake, and teardown
summary: '**TCP (Transmission Control Protocol)** delivers a reliable, full-duplex, ordered **byte stream**
  between two sockets using a 20-byte base header carrying ports, 32-bit byte-level **sequence** and **acknowledgment**...'
extractiveSummary: '**TCP (Transmission Control Protocol)** delivers a reliable, full-duplex, ordered
  **byte stream** between two sockets using a 20-byte base header carrying ports, 32-bit byte-level **sequence**
  and **acknowledgment**...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-networking
  - transport-layer-udp-and-tcp
tags:
- computer-networking
- computing
- distilled-summary
- quarry-school
- transport-layer-udp-and-tcp
relationships:
  prerequisites: &id001
  - computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp
  - computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control
  - computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# TCP headers, handshake, and teardown

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Transport layer: UDP and TCP on [Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**TCP (Transmission Control Protocol)** delivers a reliable, full-duplex, ordered **byte stream** between two sockets using a 20-byte base header carrying ports, 32-bit byte-level **sequence** and **acknowledgment** numbers, control flags (`SYN`, `ACK`, `FIN`, `RST`), a 16-bit receive window, and a 16-bit TCP checksum covering the IP pseudo-header, TCP header, and TCP payload. Every connection opens with a **three-way handshake** (`SYN`, `SYN-ACK`, `ACK`) and closes with a `FIN`/`ACK` teardown.

## Core Rule

Track TCP sequence numbers by byte count (with `SYN` and `FIN` each consuming 1 sequence number in addition to any payload bytes in the segment), read the acknowledgment number as the next expected sequence number when the `ACK` flag is set, open with `SYN -> SYN-ACK -> ACK`, and let the active closer hold `TIME_WAIT` for `2 MSL`.

## Key Steps

1. Initialize independent random 32-bit sequence numbers on client (`x`) and server (`y`) during `SYN` and `SYN-ACK`.
2. Advance the sequence number by `+1` for `SYN`, by `+len(payload)` for each data segment, and by `+1` for `FIN` (pure `ACK` segments consume 0 sequence numbers).
3. Read any incoming `ACK = n` as confirming every sequence number up to `n - 1` (covering payload bytes as well as `SYN` and `FIN`, which each consume one sequence number) and giving `n` as the next expected sequence number.
4. Trace teardown in either form: with separate passive-closer `ACK` and `FIN`, the active closer moves `FIN_WAIT_1 -> FIN_WAIT_2 -> TIME_WAIT` while the passive closer moves from `CLOSE_WAIT` to `LAST_ACK` upon sending its `FIN` and then to `CLOSED` upon receiving the client's final `ACK`; when the passive closer combines `FIN` and `ACK` in one segment, the active closer transitions directly from `FIN_WAIT_1` to `TIME_WAIT`.

## Watch Out

Do not think a pure `ACK` segment increments the sender's sequence number, and do not forget that `SYN` and `FIN` DO increment it by 1. Also remember that TCP is a byte stream, not a message protocol: two `send()` calls of 100 bytes each may arrive as one 200-byte `recv()` chunk or four 50-byte chunks unless the application frames message boundaries itself.

## Diagrams

![Labeled TCP packet header schematic with six callouts: 16-bit Ports on Src/Dst Port, 32-bit Sequence Number on Sequence Number, Next Expected on Ack Number, SYN/ACK/FIN on Flags, rwnd Flow on Window, and TCP checksum on the Checksum field.](./assets/diagrams/tcp-headers-handshake-and-teardown-picture-1.svg)

## Connections

- **Interactive lesson:** [TCP headers, handshake, and teardown on Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md)
- **Previous in unit:** [Reliable delivery and sliding windows](./reliable-delivery-and-sliding-windows.md)
- **Next in unit:** [TCP flow and congestion control](./tcp-flow-and-congestion-control.md)
- **Builds on:** [Ports, multiplexing, and UDP](../../computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp.md) — TCP builds its 20-byte header on the same 16-bit source and destination ports used for 4-tuple socket demultiplexing.
- **Builds on:** [Reliable delivery and sliding windows](../../computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows.md) — TCP extends sliding-window sequence numbering to individual stream bytes with cumulative acknowledgments.
- **Comes back in:** [TCP flow and congestion control](../../computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md) — TCP flow control reads the 16-bit receive window (rwnd) advertised in every TCP header alongside sender-side cwnd.
- **Comes back in:** [TLS 1.3, PKI, firewalls, and VPNs](../../computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns.md) — TLS 1.3 runs directly above TCP, adding 1 RTT of key negotiation and authentication after the TCP handshake.
