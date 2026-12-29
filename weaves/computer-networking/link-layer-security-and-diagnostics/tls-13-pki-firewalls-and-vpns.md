---
id: f45ae0df-5acf-51f9-bd57-9889d84b8f70
slug: tls-13-pki-firewalls-and-vpns
title: TLS 1.3, PKI, firewalls, and VPNs
summary: '**TLS 1.3 (RFC 8446)** secures internet traffic such as **HTTPS** in a single round trip by
  combining ephemeral **ECDHE** key exchange (providing forward secrecy), **X.509 PKI certificates** (proving
  server identity...'
extractiveSummary: '**TLS 1.3 (RFC 8446)** secures internet traffic such as **HTTPS** in a single round
  trip by combining ephemeral **ECDHE** key exchange (providing forward secrecy), **X.509 PKI certificates**
  (proving server identity...'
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
  - computer-networking/link-layer-security-and-diagnostics/wifi-80211-and-cellular-handoff
  - computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# TLS 1.3, PKI, firewalls, and VPNs

> **Distilled Summary** — Part of [Computer Networking](https://quarry.school/courses/computer-networking/) → Link layer, security, and diagnostics on [Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**TLS 1.3 (RFC 8446)** secures internet traffic such as **HTTPS** in a single round trip by combining ephemeral **ECDHE** key exchange (providing forward secrecy), **X.509 PKI certificates** (proving server identity via trusted Certificate Authorities), and **AEAD** symmetric encryption (providing confidentiality and authenticated integrity that detects modification). At network edges, **stateless and stateful firewalls** filter packets while **VPNs** wrap entire IP packets inside encrypted tunnels.

## Core Rule

Authenticate server identity by validating the X.509 CA chain, hostname (`SAN`), and `CertificateVerify` signature; establish forward-secret AEAD session keys in 1 RTT via TLS 1.3 ephemeral ECDHE; filter flows with stateful firewalls; and tunnel untrusted links with VPNs.

## Key Steps

1. Verify a live TLS 1.3 handshake, certificate chain, and hostname from the terminal with `openssl s_client -connect example.org:443 -servername example.org -tls1_3 -verify_hostname example.org -verify_return_error`.
2. Check the X.509 validation fields covered by that command: valid signature chain up to a trusted Root CA, non-expired validity dates, and matching Subject Alternative Name (`SAN`), alongside the `CertificateVerify` handshake signature; certificate revocation checking (via CRL or OCSP) is not enabled by default in that command and depends on the client and its configuration.
3. Distinguish **forward secrecy** (ephemeral ECDHE keys destroyed after the session, so stealing the server's long-term private key later cannot decrypt past captures) from static key exchange.
4. Order firewall rules from most specific to default-deny at the bottom, and track active flows with **stateful** inspection when matching return packets to valid connection state.

## Watch Out

Do not assume HTTPS hides which website IP or domain you connected to: IP headers stay unencrypted so routers can forward packets, and DNS queries or plaintext TLS SNI reveal the hostname unless Encrypted Client Hello (ECH) and DNS-over-HTTPS (DoH) are also enabled. Also remember a valid TLS certificate proves **identity** of the domain name you requested (`phishing-bank.example`), NOT that the site owner is trustworthy.

## Diagrams

![Sequence diagram between Client and Server showing TLS 1.3 1-RTT handshake: Client sends ClientHello + key_share; Server returns ServerHello + key_share + encrypted Cert + CertVerify + Finished; Client verifies CA chain and sends Finished + HTTPS GET; Server returns encrypted HTTPS 200 OK.](./assets/diagrams/tls-13-pki-firewalls-and-vpns-picture-1.svg)

## Connections

- **Interactive lesson:** [TLS 1.3, PKI, firewalls, and VPNs on Quarry School](https://quarry.school/courses/computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-networking/link-layer-security-and-diagnostics/tls-13-pki-firewalls-and-vpns.md)
- **Previous in unit:** [Wi-Fi 802.11 and cellular handoff](./wifi-80211-and-cellular-handoff.md)
- **Next in unit:** [Wireshark and network diagnostics](./wireshark-and-network-diagnostics.md)
- **Builds on:** [TCP headers, handshake, and teardown](../../computer-networking/transport-layer-udp-and-tcp/tcp-headers-handshake-and-teardown.md) — TLS 1.3 runs directly above TCP, adding 1 RTT of key negotiation and authentication after the TCP handshake.
- **Comes back in:** [Wireshark and network diagnostics](../../computer-networking/link-layer-security-and-diagnostics/wireshark-and-network-diagnostics.md) — A full HTTPS packet capture traces TLS 1.3 handshakes and firewall drops (SYN retries vs RST) alongside DNS and TCP.
