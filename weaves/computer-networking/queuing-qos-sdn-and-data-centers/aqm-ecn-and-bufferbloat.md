---
id: 3e265a65-c12e-5b06-bbe3-32ce516c2d25
slug: aqm-ecn-and-bufferbloat
title: AQM, ECN, and bufferbloat
summary: When network devices ship with giant **drop-tail** buffers, loss-based TCP senders keep growing
  `cwnd` until those buffers fill completely, adding hundreds of milliseconds of standing queuing delay
  known as...
extractiveSummary: When network devices ship with giant **drop-tail** buffers, loss-based TCP senders
  keep growing `cwnd` until those buffers fill completely, adding hundreds of milliseconds of standing
  queuing delay known as...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-networking
  - queuing-qos-sdn-and-data-centers
tags:
- computer-networking
- computing
- distilled-summary
- quarry-school
- queuing-qos-sdn-and-data-centers
relationships:
  prerequisites: &id001
  - computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets
  - computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# AQM, ECN, and bufferbloat

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Queuing, QoS, SDN, and data centers on [Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When network devices ship with giant **drop-tail** buffers, loss-based TCP senders keep growing `cwnd` until those buffers fill completely, adding hundreds of milliseconds of standing queuing delay known as **bufferbloat**. **Active Queue Management (AQM)** algorithms such as **RED** and **CoDel**, paired with **Explicit Congestion Notification (ECN)**, drop packets or set the IP ECN `CE` codepoint when queue occupancy or packet sojourn time crosses a threshold before the buffer overflows.

## Core Rule

Address bufferbloat by signaling congestion based on queue occupancy or sojourn time with AQM (RED, CoDel, FQ-CoDel) rather than enlarging drop-tail buffers, and use ECN (`ECT(0)=10` / `ECT(1)=01` -> `CE=11` -> TCP `ECE` -> TCP `CWR`) so routers can mark ECN-capable packets instead of dropping them.

## Key Steps

1. Measure bufferbloat by running `ping` during an idle link versus during a saturated upload/download; a large RTT spike indicates a standing queue.
2. Compute full drop-tail buffer delay as `buffer_bits / link_rate` (multiply bytes by 8 to convert to bits before dividing by bits per second).
3. Distinguish RED (probabilistic action based on average queue length between `min_th` and `max_th`) from CoDel (tracks minimum packet sojourn time against a 5 ms target across a 100 ms interval).
4. Trace the four-step ECN signaling loop across the 2-bit IP ECN field and two TCP flags: sender sets IP `ECT(0)` (`10`) or `ECT(1)` (`01`) -> congested router marks IP `CE` (`11`) -> receiver sets TCP `ECE` -> sender reduces `cwnd` and sets TCP `CWR`.

## Watch Out

Do not think making buffers bigger always reduces packet loss and improves user experience: loss-based TCP (Reno/CUBIC) treats a full buffer as its stopping signal, so doubling a drop-tail buffer doubles the standing queuing delay without increasing steady-state throughput.

## Diagrams

![Illustrative bar chart comparing standing queue delay under bulk upload load: DropTail 380 ms, RED 45 ms, CoDel 12 ms, and CoDelECN 8 ms.](./assets/diagrams/aqm-ecn-and-bufferbloat-picture-1.svg)

## Connections

- **Interactive lesson:** [AQM, ECN, and bufferbloat on Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat.md)
- **Previous in unit:** [Router queuing and token buckets](./router-queuing-and-token-buckets.md)
- **Next in unit:** [SDN, OpenFlow, and data centers](./sdn-openflow-and-data-centers.md)
- **Builds on:** [Router queuing and token buckets](../../computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets.md) — Active Queue Management replaces naive drop-tail output buffers to stop standing queues from inflating latency.
- **Builds on:** [TCP flow and congestion control](../../computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md) — ECN signals TCP congestion control (ECE and CWR) so senders halve cwnd without waiting for dropped packets.
