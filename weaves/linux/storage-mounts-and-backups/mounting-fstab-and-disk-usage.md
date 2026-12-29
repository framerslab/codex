---
id: 39c6df8b-430d-55cd-b777-8ea0b72868af
slug: mounting-fstab-and-disk-usage
title: Mount drives, fstab, df, and du
summary: Linux has no drive letters like `C:` or `D:`; instead, `mount` attaches every formatted filesystem
  onto an existing directory called a **mount point** inside the single `/` tree, and `/etc/fstab` makes
  mounts persist...
extractiveSummary: Linux has no drive letters like `C:` or `D:`; instead, `mount` attaches every formatted
  filesystem onto an existing directory called a **mount point** inside the single `/` tree, and `/etc/fstab`
  makes mounts persist...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - storage-mounts-and-backups
tags:
- computing
- distilled-summary
- linux
- quarry-school
- storage-mounts-and-backups
relationships:
  prerequisites: &id001
  - linux/storage-mounts-and-backups/block-devices-partitions-and-fs
  - linux/architecture-files-and-streams/inodes-hard-links-and-symlinks
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/storage-mounts-and-backups/archiving-compression-and-rsync
  - linux/processes-services-and-packages/boot-sequence-and-systemd-units
  - linux/processes-services-and-packages/journalctl-cron-and-timers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Mount drives, fstab, df, and du

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Storage, mounts, and backups on [Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux has no drive letters like `C:` or `D:`; instead, `mount` attaches every formatted filesystem onto an existing directory called a **mount point** inside the single `/` tree, and `/etc/fstab` makes mounts persist across reboots. Once mounted, `df` reports free blocks and **inodes** per filesystem while `du` totals disk usage by directory.

## Core Rule

Write `/etc/fstab` entries with `UUID=`, reserve `nofail` for optional mounts the host can boot without, validate every `fstab` edit before rebooting (noting that `mount -a` skips `noauto` entries and leaves already-mounted filesystems unchanged), and check both `df -h` and `df -i` on space errors.

## Key Steps

1. List active mounts with `findmnt`, and check block and inode usage with `df -hT` and `df -i`.
2. Mount a volume manually on an empty directory with `sudo mkdir -p /mnt/data && sudo mount UUID=4f2a91c0-1234-4abc-8def-1234567890ab /mnt/data`.
3. Append a persistent `UUID=` line to `/etc/fstab` (for example, `UUID=4f2a91c0-1234-4abc-8def-1234567890ab /mnt/data ext4 defaults,nofail 0 2`), run `sudo systemctl daemon-reload` to refresh systemd mount units, unmount the manual mount with `sudo umount /mnt/data`, test with `sudo findmnt --verify && sudo mount -a`, and verify the active mount with `findmnt /mnt/data`.
4. Unmount a filesystem with `sudo umount /mnt/data` (if `target is busy`, find open handles with `lsof +f -- /mnt/data` or exit that working directory).
5. Find the largest subdirectories on a single filesystem without crossing mount points using `sudo du -xh --max-depth=1 /var | sort -h`.

## Watch Out

A syntax error or missing UUID in `/etc/fstab` without `nofail` can drop a server into **emergency mode** on the next reboot, locking out remote SSH access until the entry is fixed from a local console. Mounting a drive onto a **non-empty** directory also hides the original files underneath until unmounted, making `df` show space used that `du` cannot see.

## Diagrams

![A bar chart comparing illustrative directory sizes on a sample host, ranking /var/log largest, followed by /var/lib, /usr, and /home.](./assets/diagrams/mounting-fstab-and-disk-usage-picture-1.svg)

## Connections

- **Interactive lesson:** [Mount drives, fstab, df, and du on Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md)
- **Previous in unit:** [Block devices, partitions, ext4/XFS](./block-devices-partitions-and-fs.md)
- **Next in unit:** [Archives with tar, gzip, and rsync](./archiving-compression-and-rsync.md)
- **Builds on:** [Block devices, partitions, ext4/XFS](../../linux/storage-mounts-and-backups/block-devices-partitions-and-fs.md) — /etc/fstab binds formatted filesystems by their blkid UUID to persistent mount points.
- **Builds on:** [Inodes, hard links, and symlinks](../../linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md) — Exhausting a filesystem's fixed inode table causes disk-full errors even when data blocks remain free.
- **Comes back in:** [Archives with tar, gzip, and rsync](../../linux/storage-mounts-and-backups/archiving-compression-and-rsync.md) — Backups mirror directories onto mounted backup storage destinations verified with dry runs.
- **Comes back in:** [Boot sequence and systemd services](../../linux/processes-services-and-packages/boot-sequence-and-systemd-units.md) — Mounting the root filesystem sits directly in the Linux boot path before PID 1 starts.
- **Comes back in:** [Logs with journalctl, cron, timers](../../linux/processes-services-and-packages/journalctl-cron-and-timers.md) — Inspecting journal disk usage and capping log storage prevents logs from consuming filesystem space.
