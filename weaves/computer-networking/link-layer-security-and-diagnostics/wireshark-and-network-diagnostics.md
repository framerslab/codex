---
id: 7ca840d5-ee90-544a-9af6-2e3c78499e77
slug: wireshark-and-network-diagnostics
title: Wireshark and network diagnostics
summary: 'Loading one cold HTTPS web page over IPv4 and TCP stitches every layer together in sequence:
  **DHCP** configures the host, **ARP** finds the gateway''s MAC, **DNS** resolves the server''s IP, **TCP**
  opens a 3-way...'
extractiveSummary: 'Loading one cold HTTPS web page over IPv4 and TCP stitches every layer together in
  sequence: **DHCP** configures the host, **ARP** finds the gateway''s MAC, **DNS** resolves the server''s
  IP, **TCP** opens a 3-way...'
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
  - computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns
  - computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Wireshark and network diagnostics

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Link layer, security, and diagnostics on [Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Loading one cold HTTPS web page over IPv4 and TCP stitches every layer together in sequence: **DHCP** configures the host, **ARP** finds the gateway's MAC, **DNS** resolves the server's IP, **TCP** opens a 3-way handshake, **TLS 1.3** negotiates encrypted keys, and **HTTP** fetches the page (IPv6 uses Neighbor Discovery instead of ARP, and HTTP/3 uses QUIC over UDP with integrated TLS 1.3). Isolating failures across those layers relies on terminal tools (`ping`, `traceroute`, `dig`, and `tcpdump`) and layered packet captures in **Wireshark**.

## Core Rule

Diagnose network failures layer by layer: check link/gateway (`ip neigh`, `ping`), inspect responding L3 hops (`traceroute`), test DNS (`dig`), and examine wire headers (`tcpdump` / Wireshark display filters) to distinguish silent timeouts, active port refusals, TLS errors, and retransmissions.

## Key Steps

1. Check local link and gateway state with `ip neigh`, test Layer 3 IP reachability and RTT with `ping -c 4 93.184.215.14`, and inspect responding intermediate hops with `traceroute -n 93.184.215.14`.
2. Test DNS separately from IP routing by running `dig +short example.org` (which queries your configured resolver) and `dig @1.1.1.1 +short example.org` (where `@1.1.1.1` sends the query to an alternate resolver to compare results).
3. Start capturing DNS and HTTPS traffic to disk with `tcpdump -nni any 'port 53 or (host 93.184.215.14 and tcp port 443)' -w capture.pcap` (replacing `93.184.215.14` with the IP returned by `dig` if different), then in a second terminal trigger traffic by repeating `dig +short example.org` and running `curl -sI https://example.org` before stopping `tcpdump` with Ctrl+C; omit `-w capture.pcap` and add `-l` (`tcpdump -nni any -l 'port 53 or (host 93.184.215.14 and tcp port 443)'`) when piping live text summaries through `grep` or `sort | uniq -c`.
4. Open `capture.pcap` in Wireshark and apply display filters (`dns`, `tcp.flags.syn == 1`, `tcp.flags.reset == 1`, or `tcp.analysis.retransmission`) to inspect each protocol layer separately.

## Watch Out

Do not mistake a `traceroute` row of `* * *` in the middle of a working path for a broken network. Many core routers rate-limit or suppress ICMP Time Exceeded replies while still forwarding normal transit traffic fine; if later hops and the final destination respond cleanly, the `* * *` hop is ignoring ICMP probes. Also never confuse Wireshark **capture filters** (BPF: `tcp port 443`) with **display filters** (`tcp.port == 443`), which use completely different syntax.

## Diagrams

![Four connected stage tiles for an HTTPS web request: 1. ARP & DNS finds gateway MAC and server IP; 2. TCP 3-Way completes SYN, SYN-ACK, ACK; 3. TLS 1.3 negotiates keys and validates the certificate; 4. HTTP GET receives the 200 OK payload.](./assets/diagrams/wireshark-and-network-diagnostics-picture-1.svg)

## Connections

- **Interactive lesson:** [Wireshark and network diagnostics on Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics.md)
- **Previous in unit:** [TLS 1.3, PKI, firewalls, and VPNs](./tls-13-pki-firewalls-and-vpns.md)
- **Builds on:** [TLS 1.3, PKI, firewalls, and VPNs](../../computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns.md) — A full HTTPS packet capture traces TLS 1.3 handshakes and firewall drops (SYN retries vs RST) alongside DNS and TCP.
- **Builds on:** [Ethernet, CRC, ARP, switches, VLANs](../../computer-networking/link-layer-security-and-diagnostics/ethernet-crc-arp-switches-and-vlans.md) — Wireshark dissects every captured frame starting from the outer Ethernet MAC header and ARP exchanges.
