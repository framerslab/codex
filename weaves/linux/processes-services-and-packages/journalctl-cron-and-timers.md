---
id: 02a7daa6-f144-5563-b4d7-f5065a3eb908
slug: journalctl-cron-and-timers
title: Logs with journalctl, cron, timers
summary: Linux systems using `systemd` record structured kernel and service logs in `systemd-journald`
  (queried with `journalctl`) and schedule recurring tasks with **cron** (`crontab`) or **`systemd` timers**.
extractiveSummary: Linux systems using `systemd` record structured kernel and service logs in `systemd-journald`
  (queried with `journalctl`) and schedule recurring tasks with **cron** (`crontab`) or **`systemd` timers**.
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
  - linux/processes-services-and-packages/boot-sequence-and-systemd-units
  - linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/processes-services-and-packages/packages-libraries-and-containers
  - linux/editors-text-and-shell-scripts/environment-variables-and-profiles
  - backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Logs with journalctl, cron, timers

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Processes, services, and packages on [Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/journalctl-cron-and-timers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/journalctl-cron-and-timers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux systems using `systemd` record structured kernel and service logs in `systemd-journald` (queried with `journalctl`) and schedule recurring tasks with **cron** (`crontab`) or **`systemd` timers**.

## Core Rule

Query logs with targeted `journalctl` filters (`-u`, `-p`, `-b`, `--since`), set `PATH` or specify full executable paths in `crontab` for tools outside cron's minimal `PATH`, and use a `systemd` calendar timer with `OnCalendar=` and `Persistent=true` when missed runs should trigger a single catch-up activation after downtime.

## Key Steps

1. Tail live logs for one unit with `journalctl -u nginx -f` or inspect the last 50 lines with `journalctl -u nginx -n 50 --no-pager`.
2. Investigate a sudden reboot by reading errors from the previous boot with `journalctl -b -1 -p err` (requires retained persistent journals).
3. Check how much disk space the journal uses with `journalctl --disk-usage` and set a storage cap in `/etc/systemd/journald.conf` (`SystemMaxUse=500M`).
4. Edit your user schedule with `crontab -e` and list active entries with `crontab -l`; declare `PATH=/usr/local/bin:/usr/bin:/bin` at the top of the file or invoke tools by absolute path such as `/usr/local/bin/backup.sh`.
5. Inspect active `systemd` timers and their previous/next trigger times with `systemctl list-timers` (add `--all` to include inactive timers as well).

## Watch Out

Two `cron` behaviors frequently break scheduled commands that ran interactively. First, `cron` runs with a **minimal `PATH`** (often `/usr/bin:/bin`), so executables in `/usr/local/bin` fail with `command not found` unless you set `PATH` in the crontab or use an explicit path. Second, `cron` ends the shell command at the first unescaped **`%`** in a `crontab` line, such as `date +%F`, translating `%` into a **newline** and passing the remainder to standard input. Escape it as `date +\%F` or move the command into a script file.

## Diagrams

![Four-tile cron syntax diagram: minute/hour (0-59, 0-23), day/month (1-31, 1-12), weekday (0-6 or 7 for Sunday), and shell command.](./assets/diagrams/journalctl-cron-and-timers-picture-1.svg)

## Connections

- **Interactive lesson:** [Logs with journalctl, cron, timers on Quarry School](https://quarry.school/courses/linux/processes-services-and-packages/journalctl-cron-and-timers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/processes-services-and-packages/journalctl-cron-and-timers.md)
- **Previous in unit:** [Boot sequence and systemd services](./boot-sequence-and-systemd-units.md)
- **Next in unit:** [Packages, shared libs, containers](./packages-libraries-and-containers.md)
- **Builds on:** [Boot sequence and systemd services](../../linux/processes-services-and-packages/boot-sequence-and-systemd-units.md) — systemd .timer units activate matching .service units on a calendar schedule.
- **Builds on:** [Mount drives, fstab, df, and du](../../linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md) — Inspecting journal disk usage and capping log storage prevents logs from consuming filesystem space.
- **Comes back in:** [Environment, PATH, and shell startup](../../linux/editors-text-and-shell-scripts/environment-variables-and-profiles.md) — Scheduled cron and systemd services skip interactive shell startup files and need explicit paths.
- **Comes back in:** [Logs, metrics, traces, tail latency](../../backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency.md) — Writing JSON logs to stdout integrates natively with systemd journald and log collectors.
