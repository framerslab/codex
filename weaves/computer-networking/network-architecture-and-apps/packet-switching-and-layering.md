---
id: 99fbd290-9616-5f0d-8e2e-174ccd9c4c07
slug: packet-switching-and-layering
title: Packet switching and protocol layers
summary: A **packet-switched network** splits each message into small numbered packets that share links
  dynamically through statistical multiplexing, rather than locking an idle wire as circuit switching
  does.
extractiveSummary: A **packet-switched network** splits each message into small numbered packets that
  share links dynamically through statistical multiplexing, rather than locking an idle wire as circuit
  switching does.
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
  - computer-science-foundations/networks/split-a-message-into-numbered-pieces
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp
  - computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math
  - computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Packet switching and protocol layers

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Network architecture and applications on [Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/packet-switching-and-layering/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/packet-switching-and-layering.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **packet-switched network** splits each message into small numbered packets that share links dynamically through statistical multiplexing, rather than locking an idle wire as circuit switching does. Protocol stacks divide networking into layers (application, transport, network, link, and physical) so upper protocol layers wrap data from above with framing as required (headers, and for link protocols such as Ethernet, a frame check sequence trailer) in a process called **encapsulation**, while the physical layer encodes bits onto the wire without needing its own header.

## Core Rule

Packet switching shares bursty links by forwarding self-contained packets; as data descends the stack, protocol layers add framing as required (TCP and IPv4 prepend headers, and Ethernet prepends a 14-byte header and appends a 4-byte frame check sequence), and the receiver removes matching framing as data ascends.

## Key Steps

1. Identify whether a link reserves fixed capacity per user (circuit switching) or interleaves bursts through shared queues (packet switching).
2. Assign each protocol to its TCP/IP layer: HTTP/DNS at application, TCP/UDP at transport, IP at network, and Ethernet/Wi-Fi at link.
3. Add header and trailer lengths moving down the sender stack (for example 20 B TCP + 20 B IPv4 + 14 B Ethernet header + 4 B Ethernet FCS = 58 B overhead).
4. Track which layers each device implements during ordinary forwarding: a Layer 2 switch implements the physical and link layers (reading the link header), a Layer 3 IP router implements the physical, link, and network layers (receiving and transmitting physical signals, stripping and rewriting the link header, and forwarding by IP while leaving TCP and application headers untouched, though routers can also inspect higher-layer fields), and the destination host implements all five layers, processing the TCP and application headers.

## Watch Out

Do not confuse a router's behavior with an end host's: an intermediate IP router strips and replaces the Layer 2 link header at every hop (changing source and destination MAC addresses), while leaving the IP destination address and transport payload intact. Also remember Ethernet's 1500-byte MTU limits the IP packet (IP + TCP + payload), excluding the 14-byte Ethernet header and 4-byte FCS trailer.

## Diagrams

![Four connected stage tiles moving down the protocol stack: Application holds 1000 B GET; Transport adds 20 B TCP header for 1020 B; Network adds 20 B IPv4 header for 1040 B; Link adds 18 B Ethernet framing for 1058 B.](./assets/diagrams/packet-switching-and-layering-picture-1.svg)

## Connections

- **Interactive lesson:** [Packet switching and protocol layers on Quarry School](https://quarry.school/courses/computer-networking/network-architecture-and-apps/packet-switching-and-layering/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/network-architecture-and-apps/packet-switching-and-layering.md)
- **Next in unit:** [Delay, loss, throughput, and BDP](./delay-loss-throughput-and-bdp.md)
- **Builds on:** [Split a message into numbered pieces](../../computer-science-foundations/networks/split-a-message-into-numbered-pieces.md) — Packet switching splits each long message into small numbered packets so bursty users share links dynamically.
- **Comes back in:** [Delay, loss, throughput, and BDP](../../computer-networking/network-architecture-and-apps/delay-loss-throughput-and-bdp.md) — Store-and-forward packet switching adds transmission, propagation, processing, and queuing delay at every hop.
- **Comes back in:** [IPv4, CIDR, and subnet mask math](../../computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md) — IPv4 headers wrap transport segments at Layer 3 with source/destination addresses, TTL, and protocol numbers.
- **Comes back in:** [Ethernet, CRC, ARP, switches, VLANs](../../computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md) — Ethernet frames encapsulate Layer 3 IP packets inside a 14-byte MAC header and 4-byte CRC-32 FCS trailer.
