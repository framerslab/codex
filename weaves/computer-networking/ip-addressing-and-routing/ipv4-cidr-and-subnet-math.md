---
id: 2a41e33e-06d4-5fbc-bf04-f7715cd04220
slug: ipv4-cidr-and-subnet-math
title: IPv4, CIDR, and subnet mask math
summary: An **IPv4 address** is a 32-bit number written as four decimal octets, split by a **CIDR prefix**
  (`/n`) into `n` network bits and `32 - n` host bits.
extractiveSummary: An **IPv4 address** is a 32-bit number written as four decimal octets, split by a **CIDR
  prefix** (`/n`) into `n` network bits and `32 - n` host bits.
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
  - computer-networking/network-architecture-and-apps/packet-switching-and-layering
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp
  - computer-networking/ip-addressing-and-routing/link-state-and-distance-vector
  - computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp
  - computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# IPv4, CIDR, and subnet mask math

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → IP addressing and internet routing on [Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An **IPv4 address** is a 32-bit number written as four decimal octets, split by a **CIDR prefix** (`/n`) into `n` network bits and `32 - n` host bits. Routers aggregate contiguous blocks to shrink routing tables and forward each arriving IP datagram by **longest-prefix match (LPM)**, selecting whichever matching route shares the most leading bits with the destination IP.

## Core Rule

For `/n`, compute host bits `h = 32 - n`, block size `2^h`, network ID by clearing the lowest `h` bits (`IP & mask`), broadcast by setting them to 1, and usable hosts `2^h - 2` for `/0` through `/30` (a `/31` point-to-point link has 2 usable endpoints and a `/32` identifies 1 address, with neither having a subnet broadcast address); forward packets via the matching route with the largest `/n`.

## Key Steps

1. Find the number of host bits `h = 32 - n` and the subnet mask (`n` leading 1s followed by `h` trailing 0s).
2. Locate the prefix boundary: if `n` is a multiple of 8 (`/0`, `/8`, `/16`, `/24`, `/32`), the first `n / 8` octets are fixed network octets and any remaining octets are full host octets; otherwise, the boundary octet is octet `floor(n / 8) + 1` (1-indexed) with block step `2^(8 - (n mod 8))`.
3. To find the block's first address, keep fixed network octets, round any partial boundary octet down to a multiple of the step, and set trailing host octets to `0`; to find its last address, add `step - 1` to any partial boundary octet and set trailing host octets to `255`. For `/0` through `/30`, these are the **network address** and **broadcast address** (`/31` point-to-point links and `/32` host routes have no subnet broadcast address).
4. When multiple forwarding entries match a destination IP (for example `10.4.0.0/16` and `10.4.12.0/24`), always choose the entry with the **longest prefix** (`/24`).

## Watch Out

Never aggregate two blocks unless they are equal-sized power-of-two neighbors aligned on the parent boundary: `192.168.2.0/24` and `192.168.3.0/24` aggregate cleanly into `192.168.2.0/23` (`...00000010` and `...00000011`), whereas `192.168.1.0/24` and `192.168.2.0/24` do NOT form a single `/23` because their bit-23 values differ (`00000001` vs `00000010`).

## Diagrams

![Binary place-value lamps for the 5 host bits 01101 under place values 16, 8, 4, 2, and 1, with 8, 4, and 1 lit to sum 8 + 4 + 1 = 13.](./assets/diagrams/ipv4-cidr-and-subnet-math-picture-1.svg)

## Connections

- **Interactive lesson:** [IPv4, CIDR, and subnet mask math on Quarry School](https://quarry.school/courses/computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md)
- **Next in unit:** [IPv6, DHCP, NAT, and ICMP](./ipv6-dhcp-nat-and-icmp.md)
- **Builds on:** [Packet switching and protocol layers](../../computer-networking/network-architecture-and-apps/packet-switching-and-layering.md) — IPv4 headers wrap transport segments at Layer 3 with source/destination addresses, TTL, and protocol numbers.
- **Comes back in:** [IPv6, DHCP, NAT, and ICMP](../../computer-networking/ip-addressing-and-routing/ipv6-dhcp-nat-and-icmp.md) — DHCP leases IPv4 addresses and CIDR masks, while NAT maps RFC 1918 private prefixes onto a shared public IPv4 address.
- **Comes back in:** [Link-state and distance-vector](../../computer-networking/ip-addressing-and-routing/link-state-and-distance-vector.md) — Intra-domain routing protocols populate the local forwarding table (FIB) that longest-prefix match consults on every packet.
- **Comes back in:** [Inter-AS routing with BGP](../../computer-networking/ip-addressing-and-routing/inter-as-routing-with-bgp.md) — BGP exchanges reachable CIDR prefixes, and more-specific prefixes win forwarding via longest-prefix match.
- **Comes back in:** [Ethernet, CRC, ARP, switches, VLANs](../../computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md) — Hosts use the local CIDR subnet mask to decide whether to ARP for the destination IP directly or for the default gateway.
