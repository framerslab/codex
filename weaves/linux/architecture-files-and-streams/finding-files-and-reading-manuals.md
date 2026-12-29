---
id: 873f21f5-8ad8-5143-aa23-b2c3e8698030
slug: finding-files-and-reading-manuals
title: Find files and read man pages
summary: 'Linux ships built-in discovery tools for both files and documentation: `find` walks a live directory
  tree matching names, types, sizes, or modification times, `locate` queries a prebuilt filename index,
  and `man` opens...'
extractiveSummary: 'Linux ships built-in discovery tools for both files and documentation: `find` walks
  a live directory tree matching names, types, sizes, or modification times, `locate` queries a prebuilt
  filename index, and `man` opens...'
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
  - linux/architecture-files-and-streams/inodes-hard-links-and-symlinks
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/architecture-files-and-streams/streams-pipes-tee-and-xargs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Find files and read man pages

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Architecture, files, and streams on [Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/finding-files-and-reading-manuals/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/finding-files-and-reading-manuals.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux ships built-in discovery tools for both files and documentation: `find` walks a live directory tree matching names, types, sizes, or modification times, `locate` queries a prebuilt filename index, and `man` opens numbered manual pages right in your terminal.

## Core Rule

Use `find` for live trees, metadata filters, or batched actions (previewing paths with `-print` before destructive commands), reserve `locate` for filename lookups against the `updatedb` index, and use `whatis` or `apropos` to pinpoint the right local `man` section before editing a service.

## Key Steps

1. Search live files by type and pattern with `find /etc -type f -name '*.conf'` (quote the glob).
2. Filter by size or age using `-size +100M` (over 100 MiB) or `-mtime +30` (modification age rounded down to whole days is greater than 30, i.e., at least 31 full days).
3. Inspect metadata on matched files with `-exec stat {} +` or list paths with `-print` before running a destructive command.
4. Find relevant manual pages by topic with `apropos firewall` or list matching entries and section numbers from the searched manual indexes with `whatis passwd`.
5. Inside `man`, press `/` to search forward, `n` for the next match, and `q` to quit.

## Watch Out

Omitting quotes in `find /var/log -name *.log` lets the shell expand `*.log` against your **current working directory** first. Under default POSIX/Bash globbing, when no local file matches `*.log` the shell leaves the pattern unchanged so the command appears to work, whereas one local match (`a.log`) makes `find` silently search only for `a.log` and two `.log` files trigger a syntax error (such as GNU `find`'s `paths must precede expression`). Always wrap `find` patterns in single quotes: `-name '*.log'`.

## Diagrams

![A three-column table showing a worked choice for the shared manual name passwd (columns Command, Section, Result): whatis passwd lists matching entries in the manual indexes it searches, with their section numbers; man 1 passwd opens the Section 1 command manual; and man 5 passwd (highlighted) opens the Section 5 file format manual for /etc/passwd.](./assets/diagrams/finding-files-and-reading-manuals-picture-1.svg)

## Connections

- **Interactive lesson:** [Find files and read man pages on Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/finding-files-and-reading-manuals/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/finding-files-and-reading-manuals.md)
- **Previous in unit:** [Inodes, hard links, and symlinks](./inodes-hard-links-and-symlinks.md)
- **Next in unit:** [Streams, redirection, tee, and xargs](./streams-pipes-tee-and-xargs.md)
- **Builds on:** [Inodes, hard links, and symlinks](../../linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md) — find filters live files by inode metadata such as size and modification time rather than filename alone.
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Single quotes stop the shell from expanding glob wildcards before find evaluates them.
- **Comes back in:** [Streams, redirection, tee, and xargs](../../linux/architecture-files-and-streams/streams-pipes-tee-and-xargs.md) — Pairing find -print0 with xargs -0 feeds live search results safely across paths containing spaces, quotes, or newlines.
