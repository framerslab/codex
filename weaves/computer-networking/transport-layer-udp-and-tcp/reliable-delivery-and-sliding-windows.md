---
id: b64d919b-2dc6-59cd-9daa-b13485c74d85
slug: reliable-delivery-and-sliding-windows
title: Reliable delivery and sliding windows
summary: '**Reliable data transfer** turns an unreliable channel that corrupts, reorders, or drops packets
  into an ordered lossless stream using checksums, sequence numbers, acknowledgments, and retransmission
  timers.'
extractiveSummary: '**Reliable data transfer** turns an unreliable channel that corrupts, reorders, or
  drops packets into an ordered lossless stream using checksums, sequence numbers, acknowledgments, and
  retransmission timers.'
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
  - computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Reliable delivery and sliding windows

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Transport layer: UDP and TCP on [Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Reliable data transfer** turns an unreliable channel that corrupts, reorders, or drops packets into an ordered lossless stream using checksums, sequence numbers, acknowledgments, and retransmission timers. Because **Stop-and-Wait** leaves high-speed links mostly idle, **sliding-window** protocols (**Go-Back-N** and **Selective Repeat**) pipeline multiple unacknowledged packets in flight to fill the bandwidth-delay product.

## Core Rule

Pipeline packets with a sliding window sized to the BDP to overcome Stop-and-Wait's `(L/R) / (RTT + L/R)` bottleneck; Go-Back-N uses cumulative ACKs (`W <= 2^k - 1`), whereas Selective Repeat buffers out-of-order data packets and acknowledges packets individually (`W <= 2^(k-1)`).

## Key Steps

1. Calculate Stop-and-Wait utilization `U = (L/R) / (RTT + L/R)` and minimum window `W = ceil((RTT + L/R) / (L/R))` needed for 100% link utilization.
2. Verify the sequence-number wraparound bound for a `k`-bit sequence field: `W <= 2^k - 1` for Go-Back-N and `W <= 2^(k-1)` for Selective Repeat.
3. Trace Go-Back-N by discarding any out-of-order packet at the receiver, re-sending the last cumulative ACK, and retransmitting the entire unacked window on timeout.
4. Trace Selective Repeat by buffering out-of-order data packets within the receive window, acknowledging each arrived packet individually, and delivering contiguous buffered runs once the missing packet arrives.

## Watch Out

Never pick a Selective Repeat window larger than half the sequence-number space (`W > 2^(k-1)`): with 2-bit sequence numbers (0, 1, 2, 3) and `W = 3`, if all three ACKs (`0, 1, 2`) are lost, the receiver advances its window to `[3, 0, 1]`, so a retransmitted old `pkt 0` falls inside the receiver's new window and is silently accepted as brand-new data.

## Diagrams

![Sequence diagram between Sender and Receiver: Sender sends pkt 1 and Receiver delivers pkt 1 upon arrival with ACK 1; Sender sends pkt 2 (lost) and pkt 3, and Receiver buffers pkt 3 with ACK 3; pkt 2 times out at Sender and Sender resends pkt 2 only; Receiver sends ACK 2 and delivers pkts 2 and 3 in order.](./assets/diagrams/reliable-delivery-and-sliding-windows-picture-1.svg)

## Connections

- **Interactive lesson:** [Reliable delivery and sliding windows on Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows.md)
- **Previous in unit:** [Ports, multiplexing, and UDP](./ports-multiplexing-and-udp.md)
- **Next in unit:** [TCP headers, handshake, and teardown](./tcp-headers-handshake-and-teardown.md)
- **Builds on:** [Delay, loss, throughput, and BDP](../../computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md) — Sliding windows pipeline multiple packets in flight to overcome Stop-and-Wait utilization limits and fill the bandwidth-delay product.
- **Comes back in:** [TCP headers, handshake, and teardown](../../computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md) — TCP extends sliding-window sequence numbering to individual stream bytes with cumulative acknowledgments.
