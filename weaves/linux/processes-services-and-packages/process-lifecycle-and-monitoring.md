---
id: 5882079f-7f4c-541f-8b48-64bc172a88ad
slug: process-lifecycle-and-monitoring
title: Processes, fork/exec, and monitoring
summary: A **process** is a running instance of a program, identified by a numeric **PID** and linked
  to its current parent through a **PPID** inside a single tree rooted at PID 1 (`systemd`).
extractiveSummary: A **process** is a running instance of a program, identified by a numeric **PID** and
  linked to its current parent through a **PPID** inside a single tree rooted at PID 1 (`systemd`).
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
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/processes-services-and-packages/jobs-signals-and-memory-layout
  - linux/processes-services-and-packages/boot-sequence-and-systemd-units
  - linux/processes-services-and-packages/packages-libraries-and-containers
  - linux/networking-ssh-and-hardening/sockets-ports-and-http-triage
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Processes, fork/exec, and monitoring

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Processes, services, and packages on [Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/process-lifecycle-and-monitoring/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/process-lifecycle-and-monitoring.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **process** is a running instance of a program, identified by a numeric **PID** and linked to its current parent through a **PPID** inside a single tree rooted at PID 1 (`systemd`). Linux launches new programs with a two-step **fork-and-exec** cycle and exposes live process states, CPU load, and memory usage through `/proc`, `ps`, `top`, and `htop`.

## Core Rule

Use `ps aux` or `ps -eo pid,ppid,stat,pcpu,pmem,comm` for point-in-time snapshots, compare system-wide `load average` (which includes runnable `R` and uninterruptible `D` tasks) against system-wide logical CPU capacity (using `nproc` only when the calling process's available CPU count matches the host's system-wide count, since CPU affinity or container limits can make `nproc` smaller), and triage `Z` entries by inspecting their `PPID` rather than sending signals to the defunct PID.

## Key Steps

1. View the parent-child process tree with `ps -ef --forest` or `pstree -p`.
2. List top CPU or memory consumers with `ps aux --sort=-%cpu | head -n 6` or `ps aux --sort=-%mem | head -n 6`.
3. Read the 1-, 5-, and 15-minute load averages from `uptime` (or `top`'s summary line, backed by `/proc/loadavg`) and compare them against the host's system-wide logical CPU count to judge whether demand is rising, steady, or easing.
4. Check memory usage with `free -h`, focusing on the `available` column rather than `free` because Linux uses unused RAM for caches that it can later reclaim.
5. Inspect a running process's command line, open files, and current working directory via `/proc/PID/cmdline`, `/proc/PID/fd`, and `/proc/PID/cwd`.

## Watch Out

Two common operational mistakes are panicking over a low `free` column in `free -h` and running `kill -9` on a zombie (`Z`) PID. When `free` looks small, verify actual memory pressure by checking `available` alongside `Swap` usage in `free -h` (and `MemAvailable` in `/proc/meminfo`) before sizing up RAM or restarting services. When `ps` shows a `Z` task, inspect its parent with `ps -o pid,ppid,stat,comm -p PPID` instead of signaling the defunct PID: fix the parent so it calls `wait` on exited children, or restart the parent so an adopting reaper (PID 1 or a child subreaper) collects the orphaned zombie when the old parent exits.

## Diagrams

![State diagram of Linux process states: Running, Sleeping (wait I/O and wake), Stopped (SIGSTOP and SIGCONT), and Zombie (exit until reaped).](./assets/diagrams/process-lifecycle-and-monitoring-picture-1.svg)

## Connections

- **Interactive lesson:** [Processes, fork/exec, and monitoring on Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/process-lifecycle-and-monitoring/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/process-lifecycle-and-monitoring.md)
- **Next in unit:** [Jobs, signals, and process memory](./jobs-signals-and-memory-layout.md)
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Process inspection utilities read live kernel process tables exposed through the /proc filesystem.
- **Comes back in:** [Jobs, signals, and process memory](../../linux/processes-services-and-packages/jobs-signals-and-memory-layout.md) — Signals target running processes by PID discovered through ps or pgrep.
- **Comes back in:** [Boot sequence and systemd services](../../linux/processes-services-and-packages/boot-sequence-and-systemd-units.md) — systemd starts as PID 1 at the root of the entire Linux process tree.
- **Comes back in:** [Packages, shared libs, containers](../../linux/processes-services-and-packages/packages-libraries-and-containers.md) — Namespaces and cgroups for containers are visible live under /proc/PID and lsns.
- **Comes back in:** [Sockets, ports, ss, and curl triage](../../linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md) — ss -tulnp links every listening socket directly back to its owning Linux process PID.
