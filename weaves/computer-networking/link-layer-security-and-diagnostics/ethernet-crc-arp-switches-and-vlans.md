---
id: 34418dc2-2813-5057-952c-4275b98608ce
slug: ethernet-crc-arp-switches-and-vlans
title: Ethernet, CRC, ARP, switches, VLANs
summary: The **link layer** moves frames across a single local network using **Ethernet** framing, **CRC-32**
  polynomial error detection, and 48-bit **MAC addresses**.
extractiveSummary: The **link layer** moves frames across a single local network using **Ethernet** framing,
  **CRC-32** polynomial error detection, and 48-bit **MAC addresses**.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-networking
  - link-layer-security-and-diagnostics
tags:
- computer-networking
- computing
- distilled-summary
- link-layer-security-and-diagnostics
- quarry-school
relationships:
  prerequisites: &id001
  - computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math
  - computer-networking/network-architecture-and-apps/packet-switching-and-layering
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff
  - computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Ethernet, CRC, ARP, switches, VLANs

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Link layer, security, and diagnostics on [Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **link layer** moves frames across a single local network using **Ethernet** framing, **CRC-32** polynomial error detection, and 48-bit **MAC addresses**. **ARP** maps on-link IPv4 addresses to MAC addresses, **self-learning switches** build port-to-MAC tables automatically, **Spanning Tree Protocol (STP)** breaks Layer 2 broadcast loops, and **802.1Q VLANs** carve one switch into isolated broadcast domains.

## Core Rule

Use ARP to resolve the on-link IPv4 next hop selected by routing (either a same-subnet destination or an on-link router such as the default gateway or a non-default local router) into a MAC address, check Ethernet frames for transmission errors using CRC modulo-2 division, learn switch tables from source MACs within each VLAN, block redundant Layer 2 loops with STP, and isolate broadcast domains with 802.1Q VLANs.

## Key Steps

1. Check the routing table for the destination IP to determine the on-link IPv4 next hop: ARP for the destination IP if it is on the local subnet, or ARP for the selected on-link router's IP (such as the default gateway or a more specific local router) if remote.
2. Compute a CRC remainder for `d`-bit data and `(r+1)`-bit generator `G`: append `r` zero bits to data and perform binary XOR division (no borrows) by `G`; the `r`-bit remainder is the FCS.
3. Update a switch MAC table whenever an eligible frame arrives: record `(source MAC -> incoming port)` within the relevant VLAN with a refresh timer, then forward out the destination port if known on another port, filter (drop) if the destination is on the incoming port, or flood all other ports in the VLAN when the destination is unknown or broadcast.
4. Tag frames crossing switch-to-switch trunks with IEEE 802.1Q VLAN IDs so switches never flood traffic between separate VLANs (requiring a Layer 3 router for inter-VLAN traffic).

## Watch Out

Never expect ARP to resolve a remote host's MAC address across a router. ARP broadcasts stop at Layer 3 router boundaries: to reach `93.184.215.14`, your laptop puts `93.184.215.14` in the IP destination field and its selected **on-link router's MAC** (such as the default gateway) in the Ethernet destination field. Also remember switches split collision domains per port, but all ports in one VLAN still share a single **broadcast domain**.

## Diagrams

![Sequence diagram across Host A, Switch, and Host B: Host A broadcasts an ARP request for Host B's IPv4 address to Switch, which learns A on port 1 on ingress and then floods; Host B returns a unicast ARP reply with MAC B to Switch, which learns B on port 2 on ingress and then forwards unicast; Host A sends an IP frame forwarded directly to port 2.](./assets/diagrams/ethernet-crc-arp-switches-and-vlans-picture-1.svg)

## Connections

- **Interactive lesson:** [Ethernet, CRC, ARP, switches, VLANs on Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md)
- **Next in unit:** [Wi-Fi 802.11 and cellular handoff](./wifi-80211-and-cellular-handoff.md)
- **Builds on:** [IPv4, CIDR, and subnet mask math](../../computer-networking/ip-addressing-and-routing/ipv4-cidr-and-subnet-math.md) — Hosts use the local CIDR subnet mask to decide whether to ARP for the destination IP directly or for the default gateway.
- **Builds on:** [Packet switching and protocol layers](../../computer-networking/network-architecture-and-apps/packet-switching-and-layering.md) — Ethernet frames encapsulate Layer 3 IP packets inside a 14-byte MAC header and 4-byte CRC-32 FCS trailer.
- **Comes back in:** [Wi-Fi 802.11 and cellular handoff](../../computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff.md) — Wi-Fi builds on link-layer framing and CRC-32 error checking but replaces wired collision detection with CSMA/CA.
- **Comes back in:** [Wireshark and network diagnostics](../../computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics.md) — Wireshark dissects every captured frame starting from the outer Ethernet MAC header and ARP exchanges.
