---
id: 02a02c9b-ea07-5374-bbbe-dbfe50b9dd07
slug: kernel-userspace-and-fhs
title: Kernel, user space, and FHS
summary: A **Linux distribution** pairs the privileged **Linux kernel** with unprivileged **user-space**
  programs such as shells, core utilities, libraries, and a package manager.
extractiveSummary: A **Linux distribution** pairs the privileged **Linux kernel** with unprivileged **user-space**
  programs such as shells, core utilities, libraries, and a package manager.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - architecture-files-and-streams
tags:
- architecture-files-and-streams
- computing
- distilled-summary
- linux
- quarry-school
relationships:
  prerequisites: &id001
  - git-and-command-line/the-unix-shell/navigating-paths-and-managing-files
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/architecture-files-and-streams/inodes-hard-links-and-symlinks
  - linux/users-permissions-and-access/users-groups-and-shadow-files
  - linux/storage-mounts-and-backups/block-devices-partitions-and-fs
  - linux/processes-services-and-packages/process-lifecycle-and-monitoring
  - linux/processes-services-and-packages/packages-libraries-and-containers
  - linux/networking-ssh-and-hardening/interfaces-routing-and-dns
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Kernel, user space, and FHS

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Architecture, files, and streams on [Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/kernel-userspace-and-fhs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/kernel-userspace-and-fhs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **Linux distribution** pairs the privileged **Linux kernel** with unprivileged **user-space** programs such as shells, core utilities, libraries, and a package manager. Because the operating system mediates hardware and files through system calls, every program interacts with disks, devices, and live kernel state inside one unified directory tree governed by the **Filesystem Hierarchy Standard (FHS)**.

## Core Rule

Place host-specific configuration overrides under `/etc` rather than editing packaged files in `/usr`, store persistent growing data under `/var`, and keep root-level scans or archives on a single filesystem to skip virtual kernel trees.

## Key Steps

1. Run `uname -r` to print the active Linux kernel version and `cat /etc/os-release` to identify the distribution.
2. List the root tree with `ls -l /` (or `ls -ld /bin /sbin`) to see whether `/bin` and `/sbin` are symbolic links pointing under `/usr` (such as `/usr/bin` or `/usr/sbin`) on modern distributions.
3. Inspect live hardware and kernel state without third-party tools by reading `/proc/uptime`, `/proc/meminfo`, or `/proc/cpuinfo`.
4. Look under `/etc` for static service configuration files and under `/var/log` for rotating runtime logs.
5. Never place long-term data in `/tmp` or `/run`, because both directories are cleared across reboots.

## Watch Out

Because `/proc` and `/sys` appear as ordinary directories, copying or archiving `/` recursively without staying on one filesystem tries to read virtual kernel files such as `/proc/kcore` and can hang or fill the disk. Pass `--one-file-system` to `tar` (never `-x`, which selects extraction in `tar`) and `-x` (`--one-file-system`) to `du` or `rsync` when starting from `/`.

## Diagrams

![A top-down flowchart showing user space (shells and daemons) sending system calls to the Linux kernel, which connects to hardware (CPU, RAM, disks), virtual interfaces (/dev, /proc, /sys), and FHS directories (/etc and /var).](./assets/diagrams/kernel-userspace-and-fhs-picture-1.svg)

## Connections

- **Interactive lesson:** [Kernel, user space, and FHS on Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/kernel-userspace-and-fhs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/kernel-userspace-and-fhs.md)
- **Next in unit:** [Inodes, hard links, and symlinks](./inodes-hard-links-and-symlinks.md)
- **Builds on:** [Navigate paths and manage files](../../git-and-command-line/the-unix-shell/navigating-paths-and-managing-files.md) — FHS organizes host configs, logs, devices, and kernel views under the unified Unix directory tree.
- **Comes back in:** [Inodes, hard links, and symlinks](../../linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md) — Kernel path resolution maps directory entries to inodes before checking permissions or reading data blocks.
- **Comes back in:** [Users, groups, and shadow files](../../linux/users-permissions-and-access/users-groups-and-shadow-files.md) — Host identity databases live in /etc under the Filesystem Hierarchy Standard.
- **Comes back in:** [Block devices, partitions, ext4/XFS](../../linux/storage-mounts-and-backups/block-devices-partitions-and-fs.md) — Disks and partitions appear as block device nodes under /dev.
- **Comes back in:** [Processes, fork/exec, and monitoring](../../linux/processes-services-and-packages/process-lifecycle-and-monitoring.md) — Process inspection utilities read live kernel process tables exposed through the /proc filesystem.
- **Comes back in:** [Packages, shared libs, containers](../../linux/processes-services-and-packages/packages-libraries-and-containers.md) — Distribution package managers track every file installed under system directories instead of untracked manual installs.
- **Comes back in:** [Interfaces, routing, and DNS tools](../../linux/networking-ssh-and-hardening/interfaces-routing-and-dns.md) — Host networking and resolver configs live in /etc files such as /etc/hosts and /etc/resolv.conf.
