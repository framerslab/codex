---
id: ec48031c-749d-5528-8ce5-81907a93ff2b
slug: jobs-signals-and-memory-layout
title: Jobs, signals, and process memory
summary: Linux shells control interactive tasks through **job control** (`&`, `Ctrl+Z`, `bg`, `fg`, `jobs`)
  and steer running processes with **signals**, short asynchronous kernel notifications sent to a process.
extractiveSummary: Linux shells control interactive tasks through **job control** (`&`, `Ctrl+Z`, `bg`,
  `fg`, `jobs`) and steer running processes with **signals**, short asynchronous kernel notifications
  sent to a process.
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
  - linux/processes-services-and-packages/process-lifecycle-and-monitoring
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/processes-services-and-packages/boot-sequence-and-systemd-units
  - backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Jobs, signals, and process memory

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Processes, services, and packages on [Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/jobs-signals-and-memory-layout/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/jobs-signals-and-memory-layout.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux shells control interactive tasks through **job control** (`&`, `Ctrl+Z`, `bg`, `fg`, `jobs`) and steer running processes with **signals**, short asynchronous kernel notifications sent to a process. Meanwhile, the kernel gives a typical user-space process its own isolated **virtual address space** (though Linux tasks such as threads can share an address space) split into executable code, data, heap, and stack regions.

## Core Rule

Normally try `kill PID` (`SIGTERM`, 15) first and check the explicit process state with `ps -p PID -o stat=` (plain `ps -p PID` omits the `STAT` column, though it can mark a zombie as `<defunct>` in the command column) before escalating to `kill -9 PID` (`SIGKILL`); use `RSS` for resident physical memory (including shared pages) and `PSS` for a proportional share of resident memory rather than `VSZ`.

## Key Steps

1. Pause a foreground command with `Ctrl+Z`, list shell jobs with `jobs -l`, and resume job 1 in the background with `bg %1` or foreground with `fg %1`.
2. Keep a shell job alive across SSH disconnects using `nohup ./sync.sh > sync.log 2>&1 &` (or run inside `tmux`).
3. Request shutdown with `kill -TERM PID` (equivalent to plain `kill PID`), or signal a daemon to reload configuration with `kill -HUP PID`.
4. Verify the process state with `ps -p PID -o stat=` after `SIGTERM` (a `Z` state confirms it has already exited and is awaiting reaping), and send `kill -KILL PID` (`kill -9 PID`) only if it remains running and unresponsive.
5. Inspect resident memory (`RSS`) versus mapped virtual space (`VSZ`) with `ps -o pid,rss,vsz,comm -p PID` (or `Pss` in `/proc/PID/smaps_rollup`), and check `dmesg -T | grep -i oom` for entries matching the exited PID or process name.

## Watch Out

Sending `kill -9` directly to a database or worker process bypasses its shutdown handlers, which can lose data still in user-space buffers, leave lock files on disk, or abort in-flight transactions. Running `pkill -f python` without previewing `pgrep -af python` first can match unrelated processes whose command line contains `python`. Preview matches with `pgrep -af` and try `SIGTERM` (15) first.

## Diagrams

![Virtual memory layout diagram stacked top to bottom: Stack (call frames growing down), Free space, Heap (dynamic allocations growing up), Data (globals and static), and nonwritable Code.](./assets/diagrams/jobs-signals-and-memory-layout-picture-1.svg)

## Connections

- **Interactive lesson:** [Jobs, signals, and process memory on Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/jobs-signals-and-memory-layout/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/jobs-signals-and-memory-layout.md)
- **Previous in unit:** [Processes, fork/exec, and monitoring](./process-lifecycle-and-monitoring.md)
- **Next in unit:** [Boot sequence and systemd services](./boot-sequence-and-systemd-units.md)
- **Builds on:** [Processes, fork/exec, and monitoring](../../linux/processes-services-and-packages/process-lifecycle-and-monitoring.md) — Signals target running processes by PID discovered through ps or pgrep.
- **Comes back in:** [Config, secrets, graceful shutdown](../../backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md) — Handling SIGTERM before SIGKILL gives processes a bounded window to drain work cleanly.
