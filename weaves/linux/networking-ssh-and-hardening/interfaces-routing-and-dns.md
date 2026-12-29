---
id: 44caf60d-9424-5f9a-be9a-4baec17e788a
slug: interfaces-routing-and-dns
title: Interfaces, routing, and DNS tools
summary: 'Every networked Linux host moves packets through three foundational layers: **network interfaces**
  carrying IP/CIDR addresses (`ip addr`, `ip link`), a kernel **routing table** sending non-local traffic
  to a default...'
extractiveSummary: 'Every networked Linux host moves packets through three foundational layers: **network
  interfaces** carrying IP/CIDR addresses (`ip addr`, `ip link`), a kernel **routing table** sending non-local
  traffic to a default...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - networking-ssh-and-hardening
tags:
- computing
- distilled-summary
- linux
- networking-ssh-and-hardening
- quarry-school
relationships:
  prerequisites: &id001
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/networking-ssh-and-hardening/sockets-ports-and-http-triage
  - backend-development/security-observability-and-scaling/scaling-replication-and-resilience
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Interfaces, routing, and DNS tools

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Networking, SSH, and hardening on [Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/interfaces-routing-and-dns/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/interfaces-routing-and-dns.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every networked Linux host moves packets through three foundational layers: **network interfaces** carrying IP/CIDR addresses (`ip addr`, `ip link`), a kernel **routing table** sending non-local traffic to a default gateway (`ip route`), and **name resolution** turning hostnames into IP addresses via `/etc/hosts` and DNS resolvers (`dig`, `resolvectl`). Together with `ping` and `traceroute`, these tools diagnose connectivity from bottom to top.

## Core Rule

Diagnose network issues bottom-up: link and IP (`ip -br addr`) -> gateway route (`ip route`) -> raw IP ping (`ping -c 3 <destination-IP>`) -> DNS lookup (`dig`), and use `iproute2` (`ip`) over legacy `ifconfig`.

## Key Steps

1. Inspect interface link states and IP/CIDR addresses with `ip -br -c addr`.
2. Check the default gateway and see which route the kernel picks for a destination with `ip route` and `ip route get 1.1.1.1`.
3. Test raw IP reachability with a small probe count such as `ping -c 3 1.1.1.1` (or `-c 4`) and inspect path hops with `traceroute -n 1.1.1.1`.
4. Query an address record and inspect its TTL and responding server with `dig example.com A` (use `dig example.com NS` for authoritative nameservers, or `dig +short example.com A` for a concise answer without TTLs). Test an alternate resolver with `dig @1.1.1.1 example.com A`: if the alternate resolver succeeds while the host's configured resolver fails, the issue points to the local resolver rather than the domain (whereas failure across multiple resolvers points upstream).
5. Check effective local resolver settings via `resolvectl status` or `cat /etc/resolv.conf`, and inspect `/etc/hosts` for static overrides.

## Watch Out

Editing `/etc/resolv.conf` directly on an Ubuntu, Fedora, or Debian host running `systemd-resolved` or NetworkManager gets overwritten on the next DHCP renewal or reboot (inspect with `ls -l /etc/resolv.conf`, which is often a symlink to `/run/systemd/resolve/stub-resolv.conf`). Configure persistent DNS servers through the active network manager or `systemd-resolved` rather than hand-editing the generated file.

## Diagrams

![Sequence diagram of Linux name lookup and packet routing.](./assets/diagrams/interfaces-routing-and-dns-picture-1.svg)

## Connections

- **Interactive lesson:** [Interfaces, routing, and DNS tools on Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/interfaces-routing-and-dns/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/interfaces-routing-and-dns.md)
- **Next in unit:** [Sockets, ports, ss, and curl triage](./sockets-ports-and-http-triage.md)
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Host networking and resolver configs live in /etc files such as /etc/hosts and /etc/resolv.conf.
- **Comes back in:** [Sockets, ports, ss, and curl triage](../../linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md) — Diagnosing an HTTP endpoint traces DNS lookup, TCP routing, TLS handshake, and response headers.
- **Comes back in:** [Scaling, replication, resilience](../../backend-development/security-observability-and-scaling/scaling-replication-and-resilience.md) — Load balancers use DNS, routing, and health checks to distribute traffic across stateless nodes.
