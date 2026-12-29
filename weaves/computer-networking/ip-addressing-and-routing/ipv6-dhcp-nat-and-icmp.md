---
id: 9d6dac2a-b30f-530a-9193-bc5f4f51e481
slug: ipv6-dhcp-nat-and-icmp
title: IPv6, DHCP, NAT, and ICMP
summary: 'Modern networks rely on four companion network-layer protocols: **IPv6** expands addresses to
  128 hexadecimal bits with a streamlined 40-byte header; **DHCP** leases host IP configurations via four
  DORA messages...'
extractiveSummary: 'Modern networks rely on four companion network-layer protocols: **IPv6** expands addresses
  to 128 hexadecimal bits with a streamlined 40-byte header; **DHCP** leases host IP configurations via
  four DORA messages...'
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
  - computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/ip-addressing-and-routing/link-state-and-distance-vector
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# IPv6, DHCP, NAT, and ICMP

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → IP addressing and internet routing on [Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Modern networks rely on four companion network-layer protocols: **IPv6** expands addresses to 128 hexadecimal bits with a streamlined 40-byte header; **DHCP** leases host IP configurations via four DORA messages; **NAT** shares one public IPv4 address across private LANs using port translation tables; and **ICMP** reports control errors like TTL expiration and destination unreachability.

## Core Rule

Compress IPv6 addresses by stripping per-group leading zeros and using `::` at most once; assign host configs with DHCP DORA; track private-to-public `(IP, port)` mappings in a NAT table; and diagnose reachability via ICMP Echo and Time Exceeded messages.

## Key Steps

1. Compress an IPv6 address by dropping leading zeros in every 4-hex-digit block and replacing the longest run of `0` blocks with `::` once only.
2. Follow DHCP DORA (`Discover -> Offer -> Request -> Ack`) over UDP ports `68` (client) and `67` (server).
3. Trace outbound NAT: rewrite `(private IP, private port)` to `(public WAN IP, unique NAT port)` and store the pair in the NAT translation table so returning replies rewrite back to the internal host.
4. Interpret ICMP types: Type 8/0 for `ping` echo, Type 11 for `TTL` expired (`traceroute`), and Type 3 for destination/port unreachable.

## Watch Out

Never use `::` twice in an IPv6 address (like `2001:db8::a::1`): two double colons are ambiguous because you cannot tell how many zero groups belong to each gap. Also remember that NAPT breaks pure Layer 3/4 separation because the router must inspect and rewrite transport ports and recompute IP and TCP checksums, relying on an active translation-table entry to forward returning replies to the private LAN host.

## Diagrams

![Sequence diagram between Client and DHCP Server showing the four DORA messages: Discover broadcast, Offer with lease IP 10.0.0.25, Request accepting lease 10.0.0.25, and Ack confirming IP, mask, and gateway.](./assets/diagrams/ipv6-dhcp-nat-and-icmp-picture-1.svg)

## Connections

- **Interactive lesson:** [IPv6, DHCP, NAT, and ICMP on Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp.md)
- **Previous in unit:** [IPv4, CIDR, and subnet mask math](./ipv4-cidr-and-subnet-math.md)
- **Next in unit:** [Link-state and distance-vector](./link-state-and-distance-vector.md)
- **Builds on:** [IPv4, CIDR, and subnet mask math](../../computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md) — DHCP leases IPv4 addresses and CIDR masks, while NAT maps RFC 1918 private prefixes onto a shared public IPv4 address.
