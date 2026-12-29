---
id: c9bc46ec-c221-59a4-9fdd-db744b681ea1
slug: ports-multiplexing-and-udp
title: Ports, multiplexing, and UDP
summary: Transport protocols extend host-to-host IP delivery into **process-to-process** delivery using
  16-bit **port numbers** (0 to 65535) for multiplexing and demultiplexing.
extractiveSummary: Transport protocols extend host-to-host IP delivery into **process-to-process** delivery
  using 16-bit **port numbers** (0 to 65535) for multiplexing and demultiplexing.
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
  - computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows
  - computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Ports, multiplexing, and UDP

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Transport layer: UDP and TCP on [Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Transport protocols extend host-to-host IP delivery into **process-to-process** delivery using 16-bit **port numbers** (0 to 65535) for multiplexing and demultiplexing. **UDP (User Datagram Protocol)** provides the thinnest transport layer above IP: an 8-byte header carrying source port, destination port, length, and a one's-complement checksum, trading reliability for zero handshake latency and full application control.

## Core Rule

Use port numbers to demultiplex packets to processes (an unconnected UDP socket matches the 2-tuple destination IP and port, while a connected UDP socket can also match source IP and port, and a connected TCP socket matches the 4-tuple), compute UDP's 16-bit one's-complement checksum with wraparound carry to detect bit errors, and choose UDP when low latency or custom transport framing outweighs built-in retransmission.

## Key Steps

1. Read the 16-bit source and destination ports in bytes 0 to 3 of the transport header to identify the sending and receiving processes.
2. Match incoming datagrams for an unconnected UDP socket by `(dest IP, dest port)` (or also source IP and port for a connected UDP socket) and incoming TCP segments by `(src IP, src port, dest IP, dest port)`.
3. Compute a 16-bit Internet checksum by adding 16-bit words in binary, folding any 17th-bit carry back into bit 0, and inverting every bit.
4. Verify a received datagram by summing all 16-bit words together with the checksum field; an uncorrupted segment yields all 1s (`0xFFFF`).

## Watch Out

Do not treat the 16-bit UDP checksum as cryptographically strong or able to catch every error: two complementary bit flips in the same bit column of different 16-bit words cancel out and still sum to `0xFFFF`. Also note that in IPv4 a UDP checksum of `0x0000` means checksum disabled, whereas in IPv6 the UDP checksum is mandatory.

## Diagrams

![Comparison table with columns Property, UDP, and TCP across four rows: Header size (8 bytes vs 20+ bytes), Demux tuple (2-tuple vs 4-tuple, highlighted), Reliability (Best effort vs Retransmits), and Congestion (App managed vs Built-in cwnd).](./assets/diagrams/ports-multiplexing-and-udp-picture-1.svg)

## Connections

- **Interactive lesson:** [Ports, multiplexing, and UDP on Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/ports-multiplexing-and-udp.md)
- **Next in unit:** [Reliable delivery and sliding windows](./reliable-delivery-and-sliding-windows.md)
- **Builds on:** [DNS hierarchy, records, and sockets](../../computer-networking/network-architecture-and-apps/dns-hierarchy-records-and-sockets.md) — Transport port numbers demultiplex packets to the specific UDP or TCP socket bound by DNS, HTTP, or QUIC applications.
- **Comes back in:** [TCP headers, handshake, and teardown](../../computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md) — TCP builds its 20-byte header on the same 16-bit source and destination ports used for 4-tuple socket demultiplexing.
