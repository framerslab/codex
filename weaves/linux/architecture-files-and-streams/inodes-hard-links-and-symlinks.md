---
id: e513d85d-25da-5768-9f1e-5393c112e5d7
slug: inodes-hard-links-and-symlinks
title: Inodes, hard links, and symlinks
summary: On Linux filesystems, an **inode** is the metadata structure that holds a file's owner, permissions,
  size, timestamps, link count, and pointers to its data blocks, never its filename.
extractiveSummary: On Linux filesystems, an **inode** is the metadata structure that holds a file's owner,
  permissions, size, timestamps, link count, and pointers to its data blocks, never its filename.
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
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  - git-and-command-line/the-unix-shell/navigating-paths-and-managing-files
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/architecture-files-and-streams/finding-files-and-reading-manuals
  - linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Inodes, hard links, and symlinks

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Architecture, files, and streams on [Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/inodes-hard-links-and-symlinks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

On Linux filesystems, an **inode** is the metadata structure that holds a file's owner, permissions, size, timestamps, link count, and pointers to its data blocks, never its filename. Directories are lookup tables that map human-readable filenames to inode numbers, which explains how **hard links**, **symbolic links**, and file deletion actually work.

## Core Rule

Use `ln -s` (symbolic links) for directories, cross-filesystem pointers, and versioned release paths, and reserve hard links (`ln`) for alternate names to a regular file within the same filesystem.

## Key Steps

1. Run `ls -li` or `stat filename` to view a file's inode number, link count, size, and timestamps.
2. Create a hard link on the same filesystem with `ln report.txt report-hard.txt` and confirm both share one inode number.
3. Create a symbolic link with `ln -s /srv/releases/v2 /srv/current` and verify the `l` file type and arrow in `ls -l`.
4. Resolve a symlink chain to its canonical absolute path with `readlink -f /srv/current`.
5. Check for dangling symlinks inside a folder with `find /etc -xtype l` after removing old targets so you can clean up broken links.

## Watch Out

Relative symbolic links are resolved relative to the **symlink's own directory**, not your current working directory when you ran `ln -s`. Running `ln -s app.conf /etc/app/active.conf` from `/home/alex` makes `/etc/app/active.conf` look for `/etc/app/app.conf`, not `/home/alex/app.conf`. Use an absolute target path or `ln -sr` (GNU coreutils) when linking across directories.

## Diagrams

![A left-to-right diagram: app.log and app.bak both point to sample Inode 48120 which points to Data blocks, while latest.log points to sample Inode 48125 (symlink) which references the path string app.log.](./assets/diagrams/inodes-hard-links-and-symlinks-picture-1.svg)

## Connections

- **Interactive lesson:** [Inodes, hard links, and symlinks on Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/inodes-hard-links-and-symlinks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md)
- **Previous in unit:** [Kernel, user space, and FHS](./kernel-userspace-and-fhs.md)
- **Next in unit:** [Find files and read man pages](./finding-files-and-reading-manuals.md)
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Kernel path resolution maps directory entries to inodes before checking permissions or reading data blocks.
- **Builds on:** [Navigate paths and manage files](../../git-and-command-line/the-unix-shell/navigating-paths-and-managing-files.md) — Directory paths map human-readable filenames to underlying inode numbers.
- **Comes back in:** [Find files and read man pages](../../linux/architecture-files-and-streams/finding-files-and-reading-manuals.md) — find filters live files by inode metadata such as size and modification time rather than filename alone.
- **Comes back in:** [Mount drives, fstab, df, and du](../../linux/storage-mounts-and-backups/mounting-fstab-and-disk-usage.md) — Exhausting a filesystem's fixed inode table causes disk-full errors even when data blocks remain free.
