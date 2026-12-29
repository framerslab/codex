---
id: 57683c16-d961-571c-84c0-2a33be15a1e4
slug: packages-libraries-and-containers
title: Packages, shared libs, containers
summary: Linux distributions install, verify, and upgrade software through **package managers** (`apt`,
  `dnf`, `pacman`) backed by cryptographically signed repositories, link binaries against reusable **shared
  libraries**...
extractiveSummary: Linux distributions install, verify, and upgrade software through **package managers**
  (`apt`, `dnf`, `pacman`) backed by cryptographically signed repositories, link binaries against reusable
  **shared libraries**...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - processes-services-and-packages
tags:
- computing
- distilled-summary
- linux
- processes-services-and-packages
- quarry-school
relationships:
  prerequisites: &id001
  - linux/processes-services-and-packages/journalctl-cron-and-timers
  - linux/processes-services-and-packages/process-lifecycle-and-monitoring
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  requires: *id001
  references:
  - git-and-command-line
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Packages, shared libs, containers

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Processes, services, and packages on [Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/packages-libraries-and-containers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/packages-libraries-and-containers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux distributions install, verify, and upgrade software through **package managers** (`apt`, `dnf`, `pacman`) backed by cryptographically signed repositories, link binaries against reusable **shared libraries** (`.so` files), and isolate workloads with **Linux containers** (namespaces and cgroups on one shared kernel) or **virtual machines** (a hypervisor running separate guest kernels).

## Core Rule

Prefer distribution packages over untracked manual installs, refresh APT indexes (`sudo apt update`) when needed before installing or upgrading, use `ldd` to inspect loader resolution only on trusted binaries, and inspect direct dependency names of untrusted binaries with a static ELF reader instead.

## Key Steps

1. Refresh local repository metadata when needed and install a package on Debian/Ubuntu with `sudo apt update && sudo apt install -y ripgrep` (or `sudo dnf install ripgrep` on Fedora/RHEL, `sudo pacman -Syu ripgrep` on Arch).
2. Find which installed package owns a file with `dpkg -S /usr/bin/awk` (Debian/Ubuntu) or `rpm -qf /usr/bin/awk` (Fedora/RHEL).
3. List the shared libraries a trusted executable links against with `ldd /usr/bin/curl` and look for any `not found` entries (use `readelf -d` or `objdump -p` for untrusted binaries).
4. Rebuild the shared library cache after adding a custom library path in `/etc/ld.so.conf.d/` by running `sudo ldconfig`.
5. Inspect active namespaces and cgroups of a process on the host via `lsns` and `cat /proc/PID/cgroup`.

## Watch Out

Do not run `ldd` on an **untrusted binary**, because some dynamic loaders can execute code embedded in the binary while resolving dependencies. Use `objdump -p binary | grep NEEDED` or `readelf -d binary` on untrusted executables instead to list their direct shared-library dependencies without running them. On Arch Linux, avoid partial upgrades (`pacman -Sy pkg` without `-u`), because installing a newer binary against older shared libraries can break linked dependencies.

## Diagrams

![Two-branch flowchart from Host Linux kernel: left path through Namespaces and cgroups to Container app; right path through Hypervisor and Guest kernel to VM app.](./assets/diagrams/packages-libraries-and-containers-picture-1.svg)

## Connections

- **Interactive lesson:** [Packages, shared libs, containers on Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/packages-libraries-and-containers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/packages-libraries-and-containers.md)
- **Previous in unit:** [Logs with journalctl, cron, timers](./journalctl-cron-and-timers.md)
- **Builds on:** [Processes, fork/exec, and monitoring](../../linux/processes-services-and-packages/process-lifecycle-and-monitoring.md) — Namespaces and cgroups for containers are visible live under /proc/PID and lsns.
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Distribution package managers track every file installed under system directories instead of untracked manual installs.
