---
id: 0cf3996d-aa25-55cb-a9fe-d20e5968dcc0
slug: archiving-compression-and-rsync
title: Archives with tar, gzip, and rsync
summary: Linux separates **archiving** (bundling files, permissions, and timestamps into one stream with
  `tar`) from **compression** (`gzip`, `zstd`, or `xz` shrinking a single byte stream), and provides `rsync`
  for file...
extractiveSummary: Linux separates **archiving** (bundling files, permissions, and timestamps into one
  stream with `tar`) from **compression** (`gzip`, `zstd`, or `xz` shrinking a single byte stream), and
  provides `rsync` for file...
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
  - linux/users-permissions-and-access/permissions-umask-and-acls
  - linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage
  requires: *id001
  references:
  - git-and-command-line
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Archives with tar, gzip, and rsync

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Storage, mounts, and backups on [Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/archiving-compression-and-rsync/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/archiving-compression-and-rsync.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux separates **archiving** (bundling files, permissions, and timestamps into one stream with `tar`) from **compression** (`gzip`, `zstd`, or `xz` shrinking a single byte stream), and provides `rsync` for file synchronization across local paths or SSH hosts.

## Core Rule

Inspect unfamiliar archives with `tar -tf` before extracting with `-C`, preview every `rsync --delete` command with `--dry-run` (`-n`), and verify trailing slashes on `rsync` sources (`src/` copies contents; `src` copies the directory itself).

## Key Steps

1. Create a gzip-compressed backup archive with `tar -czf etc-backup.tar.gz /etc/nginx`.
2. List an archive's paths before unpacking with `tar -tzf etc-backup.tar.gz`, then create a fresh empty destination directory and extract into it in one guarded chain: `RESTORE_DIR=$(mktemp -d) && tar -xzf etc-backup.tar.gz -C "$RESTORE_DIR"` (if you choose a fixed path instead, chain `mkdir /tmp/restore && tar -xzf etc-backup.tar.gz -C /tmp/restore` so extraction stops if the directory already exists).
3. Dry-run an incremental backup mirror with `rsync -avhn --delete /srv/app/ /mnt/backup/app/` and review every listed change.
4. Once the dry run matches expectations, remove `-n` to run the reviewed local sync (`rsync -avh --delete /srv/app/ /mnt/backup/app/`). For a remote host over SSH (`-e ssh` is the default with `host:` targets), preview that remote command with `-n` first and then run `rsync -avhz /srv/app/ ops@backup:/srv/backups/app/`, where `-z` compresses data in transit.
5. Test every backup strategy periodically by restoring into a scratch directory (extracting a `tar` archive with `-C`, or copying back from an `rsync` mirror with `rsync -avh /mnt/backup/app/ /tmp/restore-test/`) and comparing checksums against the source with `sha256sum`.

## Watch Out

Combining `rsync --delete` with the wrong trailing slash, or swapping source and destination, can delete files across the destination directory. With `tar`, `-f` must directly precede the filename: writing `tar -cfz out.tar.gz dir` accidentally creates a file literally named `z`.

## Diagrams

![A left-to-right flowchart: top branch goes from Source dir through tar -czf to backup.tar.gz; bottom branch goes from Source dir through rsync -avh --dry-run to a Dry run OK decision, then removes --dry-run to run rsync -avh into Mirror dest.](./assets/diagrams/archiving-compression-and-rsync-picture-1.svg)

## Connections

- **Interactive lesson:** [Archives with tar, gzip, and rsync on Quarry School](https://quarry.school/courses/linux/storage-mounts-and-backups/archiving-compression-and-rsync/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/storage-mounts-and-backups/archiving-compression-and-rsync.md)
- **Previous in unit:** [Mount drives, fstab, df, and du](./mounting-fstab-and-disk-usage.md)
- **Builds on:** [Permissions, umask, and POSIX ACLs](../../linux/users-permissions-and-access/permissions-umask-and-acls.md) — tar and rsync archive mode preserve file permissions, symlinks, and modification timestamps.
- **Builds on:** [Mount drives, fstab, df, and du](../../linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md) — Backups mirror directories onto mounted backup storage destinations verified with dry runs.
