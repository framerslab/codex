---
id: 8d7b2f12-0698-51ed-a737-5cc908a64006
slug: delay-loss-throughput-and-bdp
title: Delay, loss, throughput, and BDP
summary: 'Every packet-switched hop adds four delays: **processing** to inspect headers, **queuing** in
  router buffers, **transmission** (`L/R`) to push bits onto the link, and **propagation** (`d/s`) across
  the wire.'
extractiveSummary: 'Every packet-switched hop adds four delays: **processing** to inspect headers, **queuing**
  in router buffers, **transmission** (`L/R`) to push bits onto the link, and **propagation** (`d/s`)
  across the wire.'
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
  - computer-networking/network-architecture-and-apps/packet-switching-and-layering
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/network-architecture-and-apps/http-versions-and-web-caching
  - computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows
  - computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Delay, loss, throughput, and BDP

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Network architecture and applications on [Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every packet-switched hop adds four delays: **processing** to inspect headers, **queuing** in router buffers, **transmission** (`L/R`) to push bits onto the link, and **propagation** (`d/s`) across the wire. Multiplying link bandwidth by round-trip time yields the **bandwidth-delay product (BDP)**, the bytes in flight needed to fill the pipe.

## Core Rule

Compute nodal delay as `d_proc + d_queue + L/R + d/s` with matching bit and second units, cap multi-hop throughput at the bottleneck link rate, and to sustain rate `R` over a path with round-trip time `RTT`, size the in-flight window to allow about `BDP = R x RTT` bits in flight.

## Key Steps

1. Convert bytes to bits (`1 byte = 8 bits`) and decimal SI link prefixes (`1 Mbps = 10^6 bit/s`, `1 Gbps = 10^9 bit/s`) before dividing.
2. Compute transmission delay `d_trans = L / R` (packet size over link rate) and propagation delay `d_prop = d / s` (distance over signal speed).
3. For a single packet crossing `N` identical store-and-forward links with zero queuing, multiply `(L/R + d/s)` by `N`; for `P` pipelined packets, only the first packet pays all `N` hops while each remaining packet adds `L/R`.
4. Compute one-way BDP as `R x d_prop` to count bits in transit in one direction, and round-trip BDP as `R x RTT`, divided by 8, to size the required sender window in bytes while waiting for acknowledgments.

## Watch Out

Never mix bytes with bits or binary MiB with decimal networking Mbps: networking bit rates use decimal powers of 10 (`1 Mbps = 1,000,000 bits/s`), while packet sizes are given in bytes (`x 8` to convert to bits). Forgetting the factor of 8 makes every transmission delay and BDP calculation off by 8x.

## Diagrams

![Bar chart of one-way hop delay components in milliseconds for a 1500-byte packet on a 1000 km, 100 Mbps hop (assuming a signal speed of 2 x 10^8 m/s): illustrative Proc 0.05 ms, calculated Trans 0.12 ms, illustrative Queue 2.5 ms, and calculated Prop 5 ms.](./assets/diagrams/delay-loss-throughput-and-bdp-picture-1.svg)

## Connections

- **Interactive lesson:** [Delay, loss, throughput, and BDP on Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md)
- **Previous in unit:** [Packet switching and protocol layers](./packet-switching-and-layering.md)
- **Next in unit:** [HTTP/1.1, HTTP/2, HTTP/3, and CDNs](./http-versions-and-web-caching.md)
- **Builds on:** [Packet switching and protocol layers](../../computer-networking/network-architecture-and-apps/packet-switching-and-layering.md) — Store-and-forward packet switching adds transmission, propagation, processing, and queuing delay at every hop.
- **Comes back in:** [HTTP/1.1, HTTP/2, HTTP/3, and CDNs](../../computer-networking/network-architecture-and-apps/http-versions-and-web-caching.md) — Every millisecond of RTT multiplies across web assets, motivating persistent connections, HTTP/2 multiplexing, HTTP/3, and edge CDNs.
- **Comes back in:** [Reliable delivery and sliding windows](../../computer-networking/transport-layer-udp-and-tcp/reliable-delivery-and-sliding-windows.md) — Sliding windows pipeline multiple packets in flight to overcome Stop-and-Wait utilization limits and fill the bandwidth-delay product.
- **Comes back in:** [Router queuing and token buckets](../../computer-networking/queuing-qos-sdn-and-data-centers/router-queuing-and-token-buckets.md) — Router output queues drive the queuing delay component that spikes nonlinearly as link utilization approaches 100%.
