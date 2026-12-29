---
id: d813d509-e19b-5b41-8e63-6bea38671def
slug: link-state-and-distance-vector
title: Link-state and distance-vector
summary: Networking separates the **data plane** (per-packet hardware forwarding via a local FIB) from
  the **control plane** (routing algorithms that compute the forwarding table).
extractiveSummary: Networking separates the **data plane** (per-packet hardware forwarding via a local
  FIB) from the **control plane** (routing algorithms that compute the forwarding table).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-networking
  - ip-addressing-and-routing
tags:
- computer-networking
- computing
- distilled-summary
- ip-addressing-and-routing
- quarry-school
relationships:
  prerequisites: &id001
  - computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp
  - computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp
  - computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Link-state and distance-vector

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → IP addressing and internet routing on [Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/link-state-and-distance-vector/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/link-state-and-distance-vector.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Networking separates the **data plane** (per-packet hardware forwarding via a local FIB) from the **control plane** (routing algorithms that compute the forwarding table). Inside one organization, **link-state** protocols (like **OSPF**) flood local link states across the applicable flooding scope so each router runs **Dijkstra's algorithm**, whereas **distance-vector** protocols (like **RIP**) advertise destination distance metrics to direct neighbors iteratively via **Bellman-Ford**.

## Core Rule

Compute intra-AS forwarding tables in the control plane using either link-state flooding plus Dijkstra (`min` unvisited node relaxation, OSPF) or iterative neighbor Bellman-Ford relaxation (`D_x(y) = min_v(c(x,v) + D_v(y))`), guarding distance-vector against count-to-infinity.

## Key Steps

1. Initialize Dijkstra from source `A`: set `D(A) = 0` and every other node's tentative distance to infinity, then add `A` to `N'` and relax each direct outgoing link `(A, v)` to set `D(v) = c(A, v)` with predecessor `A` (nodes without a direct link from `A` remain at infinity).
2. Pick the unvisited node `u` with the smallest tentative distance `D(u)` and add `u` to the confirmed set `N'`.
3. Relax every unvisited neighbor `v` of `u`: if `D(u) + c(u, v) < D(v)`, update `D(v)` and record `u` as `v`'s predecessor, then repeat selecting and relaxing until all reachable nodes are confirmed in `N'`.
4. Build `A`'s forwarding table (FIB) by tracing each destination's predecessor chain back to the first hop leaving `A`.

## Watch Out

Do not assume poisoned reverse resolves count-to-infinity on ALL topologies: poisoned reverse breaks loops involving two directly adjacent routers, but a loop spanning three or more routers can still bounce stale costs upward until hitting the protocol's infinity cap (16 hops in RIP). Also note Dijkstra assumes non-negative link weights.

## Diagrams

![Left-to-right weighted router graph with four nodes A, B, C, D and edges A to B (cost 2), A to C (cost 5), B to C (cost 1), B to D (cost 6), and C to D (cost 2).](./assets/diagrams/link-state-and-distance-vector-picture-1.svg)

## Connections

- **Interactive lesson:** [Link-state and distance-vector on Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/link-state-and-distance-vector/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/link-state-and-distance-vector.md)
- **Previous in unit:** [IPv6, DHCP, NAT, and ICMP](./ipv6-dhcp-nat-and-icmp.md)
- **Next in unit:** [Inter-AS routing with BGP](./inter-as-routing-with-bgp.md)
- **Builds on:** [IPv4, CIDR, and subnet mask math](../../computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md) — Intra-domain routing protocols populate the local forwarding table (FIB) that longest-prefix match consults on every packet.
- **Comes back in:** [Inter-AS routing with BGP](../../computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp.md) — BGP uses the intra-AS IGP (such as OSPF) to compute the lowest-cost internal exit to each external NEXT-HOP (hot-potato routing).
- **Comes back in:** [SDN, OpenFlow, and data centers](../../computer-networking/queuing-qos-sdn-and-data-centers/sdn-openflow-and-data-centers.md) — SDN moves control-plane route computation out of individual routers into a logically centralized software controller.
