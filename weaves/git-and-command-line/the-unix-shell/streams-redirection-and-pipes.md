---
id: ea3e1963-5506-5b1d-ab46-c50ef5c058ea
slug: streams-redirection-and-pipes
title: Streams, redirection, and pipes
summary: 'Every Unix process starts with three standard data streams: **standard input** (`stdin`, file
  descriptor `0`) for reading data, **standard output** (`stdout`, `1`) for normal results, and **standard
  error** (`stderr`...'
extractiveSummary: 'Every Unix process starts with three standard data streams: **standard input** (`stdin`,
  file descriptor `0`) for reading data, **standard output** (`stdout`, `1`) for normal results, and **standard
  error** (`stderr`...'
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
  prerequisites: &id001
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts
  - linux/architecture-files-and-streams/streams-pipes-tee-and-xargs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Streams, redirection, and pipes

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → The Unix shell on [Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/streams-redirection-and-pipes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/streams-redirection-and-pipes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every Unix process starts with three standard data streams: **standard input** (`stdin`, file descriptor `0`) for reading data, **standard output** (`stdout`, `1`) for normal results, and **standard error** (`stderr`, `2`) for diagnostics. Redirection connects these streams to files, while a **pipe** (`|`) connects one command's stdout directly to the next command's stdin.

## Core Rule

Use `>` to overwrite and `>>` to append `stdout`, `2>` to capture `stderr`, `> log.txt 2>&1` (in that order) to capture both streams together, and `|` to pass `stdout` to another command's `stdin`.

## Key Steps

1. Save a command's output cleanly with `ls -1 > files.txt`, or add new lines with `echo "done" >> files.txt`.
2. Separate error messages into their own log using `ls src missing 1> ok.txt 2> err.txt`.
3. Combine stdout and stderr into one file by redirecting stdout first, then pointing descriptor 2 to the current target of descriptor 1: `cmd > run.log 2>&1`.
4. Feed one command's output into another with a pipe: `ls -1 | wc -l` counts entries in the folder.
5. Discard unwanted warnings without hiding results using `find /etc -name "*.conf" 2>/dev/null`.

## Watch Out

Never redirect a command's output back into the same file it is reading, as in `sort names.txt > names.txt`. The shell opens and truncates `names.txt` to zero bytes for `>` before `sort` even begins reading, wiping out your file. Write to a temporary name and move it into place on success: `sort names.txt > names.tmp && mv names.tmp names.txt`.

## Diagrams

![A left-to-right flowchart: stdin 0 feeds into command; solid arrow stdout 1 leads to pipe or >, while dashed arrow stderr 2 leads to terminal/2>.](./assets/diagrams/streams-redirection-and-pipes-picture-1.svg)

## Connections

- **Interactive lesson:** [Streams, redirection, and pipes on Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/streams-redirection-and-pipes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/streams-redirection-and-pipes.md)
- **Previous in unit:** [Quoting, exit codes, and editors](./quoting-exit-codes-help-and-terminal-editors.md)
- **Next in unit:** [Search text and write shell scripts](./searching-filtering-and-small-shell-scripts.md)
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Chaining sort redirection and mv with && stops immediately if sorting fails before replacing the file.
- **Comes back in:** [Search text and write shell scripts](../../git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md) — Filter pipelines pass stdout from one text command directly into the next through pipes.
- **Comes back in:** [Streams, redirection, tee, and xargs](../../linux/architecture-files-and-streams/streams-pipes-tee-and-xargs.md) — Standard streams stdin (0), stdout (1), and stderr (2) underpin redirection, pipes, and tee.
