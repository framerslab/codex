---
id: c31f68c8-eac2-523f-aec0-c0b5bfa7814a
slug: tcp-flow-and-congestion-control
title: TCP flow and congestion control
summary: 'TCP enforces two distinct rate limits at once: **flow control** caps new data transmissions
  against the receiver''s advertised buffer space (`rwnd`), while **congestion control** caps them against
  the sender''s...'
extractiveSummary: 'TCP enforces two distinct rate limits at once: **flow control** caps new data transmissions
  against the receiver''s advertised buffer space (`rwnd`), while **congestion control** caps them against
  the sender''s...'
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
  - computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat
  - computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers
  - computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# TCP flow and congestion control

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Transport layer: UDP and TCP on [Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TCP enforces two distinct rate limits at once: **flow control** caps new data transmissions against the receiver's advertised buffer space (`rwnd`), while **congestion control** caps them against the sender's **congestion window (`cwnd`)** to react to shared-router overload. The sender's allowance for sending new data is bounded by `min(cwnd, rwnd)` (bytes already in flight can temporarily exceed that limit if either window shrinks), governed by **Slow Start** and **AIMD** congestion avoidance.

## Core Rule

Apply `min(cwnd, rwnd)` to the sender's allowance for new data (bytes already in flight can exceed that limit after either window shrinks): in Slow Start increase `cwnd` per new ACK (roughly doubling per RTT under full utilization with one ACK per segment) until `ssthresh`; in AIMD grow about `+1 MSS/RTT`; on 3 duplicate ACKs set `ssthresh` to no more than `max(FlightSize / 2, 2 MSS)` (classic Reno chooses `max(FlightSize / 2, 2 MSS)`), enter Fast Recovery at `cwnd = ssthresh + 3 MSS`, and deflate `cwnd = ssthresh` when recovery completes; on every RTO timeout reset `cwnd = 1 MSS`, and recalculate `ssthresh` to no more than `max(FlightSize / 2, 2 MSS)` only on the first timeout for that segment (leaving `ssthresh` unchanged if that segment has already been retransmitted by the timer).

## Key Steps

1. Compare `cwnd` against `rwnd` (scaled by the TCP Window Scale option) to cap total data in flight at `min(cwnd, rwnd)`, so the amount of new data the sender can transmit is `max(0, min(cwnd, rwnd) - in_flight)` (bytes already in flight can temporarily exceed `min(cwnd, rwnd)` if either window shrinks).
2. In Slow Start (`cwnd < ssthresh`), add up to `+1 MSS` per ACK acknowledging new data (growing roughly twofold per RTT under full utilization with one ACK per segment).
3. In Congestion Avoidance (`cwnd >= ssthresh`), add roughly `+1 MSS` per full RTT (`MSS * MSS / cwnd` per ACK).
4. On 3 duplicate ACKs, set `ssthresh` to no more than `max(FlightSize / 2, 2 MSS)` (classic Reno chooses the upper bound), set `cwnd = ssthresh + 3 MSS` on entry to Fast Recovery, retransmit the missing segment immediately, and deflate `cwnd` to `ssthresh` when recovery completes; on every RTO timeout, reset `cwnd = 1 MSS`, and recalculate `ssthresh` to no more than `max(FlightSize / 2, 2 MSS)` only on the first timeout for that segment (leaving `ssthresh` unchanged if that segment has already been retransmitted by the timer).

## Watch Out

Do not confuse **flow control** (`rwnd`) with **congestion control** (`cwnd`): `rwnd` tracks a single slow receiving host's memory buffer and is carried in the TCP header, whereas `cwnd` tracks shared path congestion and exists only as a local sender variable never sent on the wire. Also note that TCP estimates `RTO` dynamically from smoothed RTT (`SRTT`) plus four times RTT variance (`4 x RTTVAR`), not a fixed millisecond constant.

## Diagrams

![Line chart of TCP congestion window (cwnd in MSS) across RTT rounds 1 to 14: exponential Slow Start from 1 to 8 at round 4, linear AIMD from 8 to 12 at round 8, post-recovery drop to ssthresh of 6 at round 9 after 3 duplicate ACKs with 12 MSS in flight, then linear AIMD climbing from 6 to 11 by round 14.](./assets/diagrams/tcp-flow-and-congestion-control-picture-1.svg)

## Connections

- **Interactive lesson:** [TCP flow and congestion control on Quarry School](https://quarry.school/courses/computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md)
- **Previous in unit:** [TCP headers, handshake, and teardown](./tcp-headers-handshake-and-teardown.md)
- **Builds on:** [TCP headers, handshake, and teardown](../../computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md) — TCP flow control reads the 16-bit receive window (rwnd) advertised in every TCP header alongside sender-side cwnd.
- **Comes back in:** [AQM, ECN, and bufferbloat](../../computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat.md) — ECN signals TCP congestion control (ECE and CWR) so senders halve cwnd without waiting for dropped packets.
- **Comes back in:** [SDN, OpenFlow, and data centers](../../computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers.md) — Data center ECMP hashes each packet's 5-tuple so TCP flows stay in order and avoid spurious 3-duplicate-ACK cwnd cuts.
- **Comes back in:** [Wi-Fi 802.11 and cellular handoff](../../computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff.md) — Wi-Fi uses immediate link-layer ACKs so noisy wireless frames retransmit locally before TCP misreads loss as congestion.
