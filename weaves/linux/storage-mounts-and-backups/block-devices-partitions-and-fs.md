---
id: f27f9e19-831a-5e8a-924a-0e4389acf7ac
slug: block-devices-partitions-and-fs
title: Block devices, partitions, ext4/XFS
summary: Linux exposes disks and SSDs as **block devices** under `/dev` (such as `/dev/sda` for SATA/SCSI
  or `/dev/nvme0n1` for NVMe), slices them into **partitions** using a GPT or MBR partition table, optionally
  pools them...
extractiveSummary: Linux exposes disks and SSDs as **block devices** under `/dev` (such as `/dev/sda`
  for SATA/SCSI or `/dev/nvme0n1` for NVMe), slices them into **partitions** using a GPT or MBR partition
  table, optionally pools them...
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
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Block devices, partitions, ext4/XFS

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Storage, mounts, and backups on [Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/block-devices-partitions-and-fs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/block-devices-partitions-and-fs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux exposes disks and SSDs as **block devices** under `/dev` (such as `/dev/sda` for SATA/SCSI or `/dev/nvme0n1` for NVMe), slices them into **partitions** using a GPT or MBR partition table, optionally pools them with **LVM**, and formats each volume with a **filesystem** such as `ext4` or `XFS` so files persist on disk across reboots.

## Core Rule

Always inspect `lsblk -f` and double-check the exact target device before partitioning or running `mkfs`, and prefer LVM when storage sizes may need to grow later.

## Key Steps

1. List every disk, partition, LVM volume, filesystem type, and UUID with `lsblk -f`.
2. Inspect exact block UUIDs, filesystem types, and partition labels directly from block metadata with `sudo blkid`.
3. Inspect existing LVM layers with `sudo pvs`, `sudo vgs`, and `sudo lvs`.
4. Format a verified empty partition or logical volume with `sudo mkfs.ext4 -L data /dev/sdb1` (where `-L data` sets the filesystem label) or `sudo mkfs.xfs /dev/vg0/var`.
5. Once a logical volume is mounted (such as `/dev/vg0/var` on `/var`) and its Volume Group has free extents, grow the logical volume and its filesystem together online with `sudo lvextend -r -L +10G /dev/vg0/var`.

## Watch Out

Running `mkfs.ext4` on the wrong block device, or on a whole disk `/dev/sdb` instead of partition `/dev/sdb1`, overwrites existing partition-table and filesystem metadata (non-interactive runs or `-F` proceed without prompting). Unlike `ext4`, which supports offline shrinking with `resize2fs`, XFS does not provide general-purpose shrinking (available shrink support depends on the kernel and tools and is limited to the last allocation group), so keeping unallocated space in a Volume Group avoids over-allocating an XFS logical volume at install time.

## Diagrams

![A top-down storage stack diagram: partition /dev/nvme0n1p2 -> Physical Volume (PV) -> Volume Group vg0 -> Logical Volumes root (ext4) and var (XFS).](./assets/diagrams/block-devices-partitions-and-fs-picture-1.svg)

## Connections

- **Interactive lesson:** [Block devices, partitions, ext4/XFS on Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/block-devices-partitions-and-fs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/block-devices-partitions-and-fs.md)
- **Next in unit:** [Mount drives, fstab, df, and du](./mounting-fstab-and-disk-usage.md)
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Disks and partitions appear as block device nodes under /dev.
- **Comes back in:** [Mount drives, fstab, df, and du](../../linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md) — /etc/fstab binds formatted filesystems by their blkid UUID to persistent mount points.
