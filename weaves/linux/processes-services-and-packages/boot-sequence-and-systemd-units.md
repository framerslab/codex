---
id: 0e37adf6-e509-5e1f-a94a-07f4de424cae
slug: boot-sequence-and-systemd-units
title: Boot sequence and systemd services
summary: When a Linux machine powers on, **UEFI** firmware launches the **GRUB** bootloader, which loads
  the **Linux kernel** and a temporary **initramfs** into RAM; the kernel and `initramfs` then unlock
  and mount the real...
extractiveSummary: When a Linux machine powers on, **UEFI** firmware launches the **GRUB** bootloader,
  which loads the **Linux kernel** and a temporary **initramfs** into RAM; the kernel and `initramfs`
  then unlock and mount the real...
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
  - linux/processes-services-and-packages/jobs-signals-and-memory-layout
  - linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage
  - linux/processes-services-and-packages/process-lifecycle-and-monitoring
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/processes-services-and-packages/journalctl-cron-and-timers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Boot sequence and systemd services

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Processes, services, and packages on [Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/boot-sequence-and-systemd-units/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/boot-sequence-and-systemd-units.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When a Linux machine powers on, **UEFI** firmware launches the **GRUB** bootloader, which loads the **Linux kernel** and a temporary **initramfs** into RAM; the kernel and `initramfs` then unlock and mount the real root filesystem before handing control to **PID 1 (`systemd`)**. From there, `systemd` brings the host up to a target state (such as `multi-user.target`) by starting declarative **unit files** managed with `systemctl`.

## Core Rule

Distinguish `start`/`stop` (runtime state now) from `enable`/`disable` (installation symlinks that can affect activation at boot); run `sudo systemctl daemon-reload` after manually editing system unit files, whereas a successful `sudo systemctl edit` reloads the manager configuration automatically and places drop-in overrides under `/etc/systemd/system/`.

## Key Steps

1. Check whether a service is active and enabled with `systemctl status nginx` or list failed units with `systemctl --failed`.
2. Start and enable a service in one step with `sudo systemctl enable --now myapp.service`.
3. Inspect the on-disk unit file and drop-in override files with `systemctl cat nginx.service` (which reflects files on disk, even before `daemon-reload` updates the loaded definition).
4. Override a setting on a vendor service with `sudo systemctl edit nginx.service` instead of editing `/usr/lib/systemd/system/`.
5. Reload `systemd`'s configuration cache with `sudo systemctl daemon-reload` after manually creating or modifying a `.service` file, then run `sudo systemctl restart myapp.service` to stop and start the unit with the updated definition.

## Watch Out

Direct edits to a vendor unit file under `/usr/lib/systemd/system/` can be overwritten when the package manager upgrades that package. Manually editing a unit in `/etc/systemd/system/` without running `sudo systemctl daemon-reload` leaves `systemd` using the previously loaded unit definition on `systemctl restart`.

## Diagrams

![Timeline schematic of five Linux boot stages: UEFI firmware, GRUB loader, Linux kernel with initramfs, systemd as PID 1, and started system services.](./assets/diagrams/boot-sequence-and-systemd-units-picture-1.svg)

## Connections

- **Interactive lesson:** [Boot sequence and systemd services on Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/boot-sequence-and-systemd-units/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/boot-sequence-and-systemd-units.md)
- **Previous in unit:** [Jobs, signals, and process memory](./jobs-signals-and-memory-layout.md)
- **Next in unit:** [Logs with journalctl, cron, timers](./journalctl-cron-and-timers.md)
- **Builds on:** [Mount drives, fstab, df, and du](../../linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md) — Mounting the root filesystem sits directly in the Linux boot path before PID 1 starts.
- **Builds on:** [Processes, fork/exec, and monitoring](../../linux/processes-services-and-packages/process-lifecycle-and-monitoring.md) — systemd starts as PID 1 at the root of the entire Linux process tree.
- **Comes back in:** [Logs with journalctl, cron, timers](../../linux/processes-services-and-packages/journalctl-cron-and-timers.md) — systemd .timer units activate matching .service units on a calendar schedule.
