---
id: 65e168b2-a4b4-5519-ab3f-74c84a486350
slug: sdn-openflow-and-data-centers
title: SDN, OpenFlow, and data centers
summary: '**Software-Defined Networking (SDN)** decouples a logically centralized software **controller**
  from commodity switches programmed via **match-action** flow tables (such as **OpenFlow**).'
extractiveSummary: '**Software-Defined Networking (SDN)** decouples a logically centralized software **controller**
  from commodity switches programmed via **match-action** flow tables (such as **OpenFlow**).'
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
  - computer-networking/queuing-qos-sdn-and-data-centers/aqm-ecn-and-bufferbloat
  - computer-networking/ip-addressing-and-routing/link-state-and-distance-vector
  - computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# SDN, OpenFlow, and data centers

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Queuing, QoS, SDN, and data centers on [Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Software-Defined Networking (SDN)** decouples a logically centralized software **controller** from commodity switches programmed via **match-action** flow tables (such as **OpenFlow**). Inside hyperscale data centers, flat **Clos / leaf-spine** and **fat-tree** topologies replace single-root trees and use **Equal-Cost Multi-Path (ECMP)** flow hashing across parallel east-west paths between servers.

## Core Rule

Use SDN match-action tables (`match header fields -> forward/drop/modify/controller`) to unify routing, NAT, and firewalling in software, wire data centers in multi-path Clos leaf-spine fabrics with bidirectional leaf-spine links, and hash flows across equal-cost spines using 5-tuple ECMP.

## Key Steps

1. Read an OpenFlow table from highest priority down: match packet fields (`in_port`, `eth_dst`, `ipv4_dst`, `tcp_dst`), update counters, and execute the matched action.
2. Count parallel equal-cost paths between any two distinct racks in a leaf-spine fabric: it equals the number of spine switches `S`.
3. Verify a leaf switch's oversubscription ratio by comparing total downlink bandwidth to servers against total uplink bandwidth to all spines (`downlinks / uplinks`).
4. Compute ECMP path selection as `hash(src_ip, dst_ip, proto, src_port, dst_port) mod N_paths`; while the set of available spine next hops stays unchanged, packets with the same 5-tuple follow the same spine.

## Watch Out

Never balance TCP packets across ECMP spines by per-packet round-robin. Slight queue-length differences between spines cause packets from the same TCP flow to arrive out of order, triggering 3 duplicate ACKs and causing TCP to needlessly reduce `cwnd` even when links are uncongested. Hash per-flow (5-tuple) instead.

## Diagrams

![Top-down Clos fabric diagram: SDN Controller at top programs Spine 1, Spine 2, Leaf 1 (Rack A), and Leaf 2 (Rack B); bidirectional links connect each Spine to both Leaf 1 and Leaf 2, creating two equal-cost paths between racks.](./assets/diagrams/sdn-openflow-and-data-centers-picture-1.svg)

## Connections

- **Interactive lesson:** [SDN, OpenFlow, and data centers on Quarry School](https://quarry.school/courses/computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers.md)
- **Previous in unit:** [AQM, ECN, and bufferbloat](./aqm-ecn-and-bufferbloat.md)
- **Builds on:** [Link-state and distance-vector](../../computer-networking/ip-addressing-and-routing/link-state-and-distance-vector.md) — SDN moves control-plane route computation out of individual routers into a logically centralized software controller.
- **Builds on:** [TCP flow and congestion control](../../computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md) — Data center ECMP hashes each packet's 5-tuple so TCP flows stay in order and avoid spurious 3-duplicate-ACK cwnd cuts.
