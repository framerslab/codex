---
id: ed90baea-4ac2-5af3-baf9-0449aa6d4563
slug: wifi-80211-and-cellular-handoff
title: Wi-Fi 802.11 and cellular handoff
summary: Wireless links face rapid **path loss**, multipath fading, and the **hidden terminal problem**,
  making wired collision detection impractical.
extractiveSummary: Wireless links face rapid **path loss**, multipath fading, and the **hidden terminal
  problem**, making wired collision detection impractical.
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
  - computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans
  - computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Wi-Fi 802.11 and cellular handoff

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Link layer, security, and diagnostics on [Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Wireless links face rapid **path loss**, multipath fading, and the **hidden terminal problem**, making wired collision detection impractical. **IEEE 802.11 (Wi-Fi)** uses **CSMA/CA** (listening before speaking, backing off randomly, confirming unicast frames with link-layer ACKs, and optionally reserving airtime via **RTS/CTS**), while **cellular networks** keep moving devices connected through coordinated base-station **handoffs** and mobility anchors.

## Core Rule

Because radios suffer hidden terminals and cannot run CSMA/CD, Wi-Fi uses CSMA/CA (DIFS + random backoff + SIFS link-layer ACK + optional RTS/CTS NAV reservations), while cellular networks preserve active IP flows during movement via coordinated base-station handoffs and core mobility anchors.

## Key Steps

1. Check why CSMA/CD fails over radio: transmit power dwarfs received signals and hidden terminals cannot hear each other's transmissions.
2. Follow 802.11 CSMA/CA timing: wait `DIFS`, count down random backoff slots while idle, transmit `DATA`, wait `SIFS`, and receive link-layer `ACK`.
3. Use `RTS/CTS` when hidden terminals collide on large frames: stations that overhear AP `B`'s `CTS` read its Duration field, set their virtual carrier-sense timer (`NAV`), and defer for the reserved `DATA + ACK` duration.
4. Trace cellular handoff: device sends measurement reports -> source base station notifies target base station -> target allocates radio bearer -> core gateway switches user-plane tunnel to target cell without breaking TCP sockets.

## Watch Out

Do not confuse **hidden terminals** (A and C cannot hear each other and collide at B) with **exposed terminals** (B transmits to A while C wants to transmit to D; C hears B and needlessly defers even though A and D would not interfere). Also note that Wi-Fi adds link-layer ACKs ON TOP OF TCP ACKs because wireless bit error rates are far higher than wired fiber, so local retries can recover a noisy frame before TCP detects a loss.

## Diagrams

![Sequence diagram across Host A, Access Point B, and Hidden Node C: Host A sends RTS to AP B; AP B sends CTS addressed to Host A, which Hidden Node C overhears to set its NAV and defer; Host A transmits DATA to AP B; AP B returns SIFS + ACK to Host A.](./assets/diagrams/wifi-80211-and-cellular-handoff-picture-1.svg)

## Connections

- **Interactive lesson:** [Wi-Fi 802.11 and cellular handoff on Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff.md)
- **Previous in unit:** [Ethernet, CRC, ARP, switches, VLANs](./ethernet-crc-arp-switches-and-vlans.md)
- **Next in unit:** [TLS 1.3, PKI, firewalls, and VPNs](./tls-13-pki-firewalls-and-vpns.md)
- **Builds on:** [Ethernet, CRC, ARP, switches, VLANs](../../computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md) — Wi-Fi builds on link-layer framing and CRC-32 error checking but replaces wired collision detection with CSMA/CA.
- **Builds on:** [TCP flow and congestion control](../../computer-networking/transport-layer-udp-and-tcp/tcp-flow-and-congestion-control.md) — Wi-Fi uses immediate link-layer ACKs so noisy wireless frames retransmit locally before TCP misreads loss as congestion.
