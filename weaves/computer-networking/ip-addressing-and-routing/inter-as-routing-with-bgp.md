---
id: 652fa17e-bade-5419-88ea-590228588d41
slug: inter-as-routing-with-bgp
title: Inter-AS routing with BGP
summary: The global internet is a federation of tens of thousands of independently operated networks called
  **Autonomous Systems (ASes)** glued together by **BGP (Border Gateway Protocol)**.
extractiveSummary: The global internet is a federation of tens of thousands of independently operated
  networks called **Autonomous Systems (ASes)** glued together by **BGP (Border Gateway Protocol)**.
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
  - computer-networking/ip-addressing-and-routing/link-state-and-distance-vector
  - computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Inter-AS routing with BGP

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → IP addressing and internet routing on [Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The global internet is a federation of tens of thousands of independently operated networks called **Autonomous Systems (ASes)** glued together by **BGP (Border Gateway Protocol)**. Unlike shortest-path intra-AS routing, BGP is a **path-vector** protocol running over TCP port 179 that selects routes by **business policy** first (`LOCAL-PREF`, customer over peer over provider) and detects inter-AS loops by checking the full **`AS-PATH`**.

## Core Rule

Normally exclude any received BGP route whose `AS-PATH` already contains your own ASN (subject to configured exceptions), pick routes by `LOCAL-PREF` before shortest `AS-PATH` and hot-potato exit cost, apply valley-free export policy (only carry transit when a paying customer is on at least one end), and prepend your own ASN to `AS-PATH` on outgoing eBGP announcements.

## Key Steps

1. Inspect `AS-PATH` on every incoming eBGP update and by default exclude any route that already contains your own ASN (subject to configured exceptions).
2. Classify each neighbor link as customer (pays you), peer (settlement-free), or provider (you pay them) to assign `LOCAL-PREF`.
3. Rank eligible candidate routes to the same prefix in order: highest `LOCAL-PREF` (customer > peer > provider), shortest `AS-PATH`, lowest IGP distance to `NEXT-HOP` (hot-potato).
4. Apply valley-free export filtering to the selected route (exporting customer routes to everyone, and peer or provider routes ONLY to customers), and prepend your own AS number to `AS-PATH` on each outgoing eBGP announcement.

## Watch Out

Never assume BGP always picks the shortest `AS-PATH` or the lowest physical latency. `LOCAL-PREF` (economic policy) beats `AS-PATH` length, and an AS hop count says nothing about whether a single AS spans one city or an entire continent. Also remember that advertising a more-specific `/24` inside someone else's `/16` hijacks traffic globally because routers always apply longest-prefix match first, which is why operators deploy RPKI Route Origin Validation.

## Diagrams

![Top-down AS relationship flowchart: Tier-1 AS1 connects down as provider to ISP AS2 and Peer AS3; AS2 and AS3 are joined by an undirected peer link (no peer-to-peer transit), with AS3 drawn below AS2 in the top-down layout; ISP AS2 serves Customer AS4 below.](./assets/diagrams/inter-as-routing-with-bgp-picture-1.svg)

## Connections

- **Interactive lesson:** [Inter-AS routing with BGP on Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp.md)
- **Previous in unit:** [Link-state and distance-vector](./link-state-and-distance-vector.md)
- **Builds on:** [Link-state and distance-vector](../../computer-networking/ip-addressing-and-routing/link-state-and-distance-vector.md) — BGP uses the intra-AS IGP (such as OSPF) to compute the lowest-cost internal exit to each external NEXT-HOP (hot-potato routing).
- **Builds on:** [IPv4, CIDR, and subnet mask math](../../computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md) — BGP exchanges reachable CIDR prefixes, and more-specific prefixes win forwarding via longest-prefix match.
