---
id: 60fe2b88-fe93-56d1-9e1f-292d89348224
slug: navigating-paths-and-managing-files
title: Navigate paths and manage files
summary: A **shell** is a text program that reads typed commands and asks the operating system to run
  them on your files and directories.
extractiveSummary: A **shell** is a text program that reads typed commands and asks the operating system
  to run them on your files and directories.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - git-and-command-line
  - the-unix-shell
tags:
- computing
- distilled-summary
- git-and-command-line
- quarry-school
- the-unix-shell
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  - linux/architecture-files-and-streams/inodes-hard-links-and-symlinks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Navigate paths and manage files

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → The Unix shell on [Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/navigating-paths-and-managing-files/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/navigating-paths-and-managing-files.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **shell** is a text program that reads typed commands and asks the operating system to run them on your files and directories. Every file lives in one tree rooted at `/`, and your **working directory** is the folder the shell looks in whenever you give a relative path rather than starting from `/`.

## Core Rule

Start a path with `/` for an absolute address from the root, or omit `/` to resolve from the current working directory; check `pwd` before running destructive commands like `rm`.

## Key Steps

1. Run `pwd` to confirm your current working directory and `ls -la` to list regular and hidden files.
2. Move with `cd target` for a subfolder, `cd ..` for the parent, or `cd ~` for your home directory.
3. Create directories with `mkdir -p project/src` and empty files with `touch project/README.md`.
4. Copy files with `cp a.txt b.txt` (add `-r` for folders) and move or rename with `mv old.txt new.txt`.
5. Preview wildcards with `echo *.txt` before removing files with `rm` or directories with `rm -r`.

## Watch Out

`rm` does not move files to a graphical Trash folder: removed files are unlinked immediately, and `rm -rf` deletes an entire directory tree without prompting. Adding a stray space in `rm -rf build /` turns one path into two arguments and targets `/`. Always check `pwd` and test globs with `echo` or `ls` first, or pass `-i` to prompt before each deletion.

## Diagrams

![A top-down directory tree starting at the root directory /, leading to home/alex, then project, which contains notes.txt and README.md.](./assets/diagrams/navigating-paths-and-managing-files-picture-1.svg)

## Connections

- **Interactive lesson:** [Navigate paths and manage files on Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/navigating-paths-and-managing-files/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/navigating-paths-and-managing-files.md)
- **Next in unit:** [File permissions, env, and PATH](./permissions-environment-and-path.md)
- **Comes back in:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — Running a local script requires an explicit relative path containing a slash such as ./deploy.sh.
- **Comes back in:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — FHS organizes host configs, logs, devices, and kernel views under the unified Unix directory tree.
- **Comes back in:** [Inodes, hard links, and symlinks](../../linux/architecture-files-and-streams/inodes-hard-links-and-symlinks.md) — Directory paths map human-readable filenames to underlying inode numbers.
