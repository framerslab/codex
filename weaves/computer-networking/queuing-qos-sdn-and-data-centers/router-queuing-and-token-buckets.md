---
id: 0457c0da-8cdc-5037-8e8e-6a35e227de71
slug: router-queuing-and-token-buckets
title: Router queuing and token buckets
summary: Inside a router, packets enter **input ports**, cross a **switching fabric**, and contend for
  **output queues** whose delay grows nonlinearly as link utilization approaches 100%.
extractiveSummary: Inside a router, packets enter **input ports**, cross a **switching fabric**, and contend
  for **output queues** whose delay grows nonlinearly as link utilization approaches 100%.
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
  - computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Router queuing and token buckets

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Queuing, QoS, SDN, and data centers on [Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Inside a router, packets enter **input ports**, cross a **switching fabric**, and contend for **output queues** whose delay grows nonlinearly as link utilization approaches 100%. Scheduling policies (**FIFO drop-tail**, **Priority Queuing**, and **Weighted Fair Queuing (WFQ)**) plus **token bucket** shapers and **DiffServ** QoS markings determine packet service order and burst bounds.

## Core Rule

Provision link headroom below the steep M/M/1 queuing knee, allocate bandwidth shares across traffic classes with WFQ and DiffServ DSCP markings, and bound bursty edge sources with a token bucket (`max bytes in interval t <= r*t + b`).

## Key Steps

1. Identify whether contention sits at input ports (HOL blocking) or output ports (multiple flows converging onto one slower egress link).
2. Compute each WFQ class's minimum bandwidth share as `R_i = R * (w_i / sum(w))` across active queues.
3. Size a token bucket by specifying steady refill rate `r`, burst depth `b`, and peak egress link rate `P` (`P > r`); maximum burst duration at peak rate `P` is `T_burst = b / (P - r)`.
4. Distinguish **traffic shaping** (buffering excess packets until tokens refill) from **policing** (dropping or remarking excess packets immediately).

## Watch Out

Do not assume a token bucket of burst size `b = 2 MB` can transmit only `2 MB` during a peak burst: tokens keep refilling at rate `r` while the bucket drains, so total data emitted at peak rate `P` before hitting steady rate `r` is `P * b / (P - r)` (`2.5 MB` above), strictly larger than `b`.

## Diagrams

![Line chart plotting calculated M/M/1 values of 1 / (1 - rho) (mean time in system divided by mean service time) at utilization rho from 0.1 (1.11) and 0.5 (2) up to 0.8 (5), 0.9 (10), and 0.95 (20).](./assets/diagrams/router-queuing-and-token-buckets-picture-1.svg)

## Connections

- **Interactive lesson:** [Router queuing and token buckets on Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets.md)
- **Next in unit:** [AQM, ECN, and bufferbloat](./aqm-ecn-and-bufferbloat.md)
- **Builds on:** [Delay, loss, throughput, and BDP](../../computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md) — Router output queues drive the queuing delay component that spikes nonlinearly as link utilization approaches 100%.
- **Comes back in:** [AQM, ECN, and bufferbloat](../../computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat.md) — Active Queue Management replaces naive drop-tail output buffers to stop standing queues from inflating latency.
