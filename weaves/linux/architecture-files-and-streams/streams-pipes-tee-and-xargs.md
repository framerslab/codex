---
id: f91106b5-bb18-5fcf-ac97-9fa9918e4e92
slug: streams-pipes-tee-and-xargs
title: Streams, redirection, tee, and xargs
summary: 'Every Linux process opens three **standard streams** by default: **stdin** (file descriptor
  `0`), **stdout** (file descriptor `1`), and **stderr** (file descriptor `2`).'
extractiveSummary: 'Every Linux process opens three **standard streams** by default: **stdin** (file descriptor
  `0`), **stdout** (file descriptor `1`), and **stderr** (file descriptor `2`).'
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
  - linux/architecture-files-and-streams/finding-files-and-reading-manuals
  - git-and-command-line/the-unix-shell/streams-redirection-and-pipes
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Streams, redirection, tee, and xargs

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Architecture, files, and streams on [Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/streams-pipes-tee-and-xargs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/streams-pipes-tee-and-xargs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every Linux process opens three **standard streams** by default: **stdin** (file descriptor `0`), **stdout** (file descriptor `1`), and **stderr** (file descriptor `2`). Shell redirection operators (`>`, `>>`, `2>`, `2>&1`) rewire those file descriptors to files or `/dev/null`, while pipes (`|`), `tee`, and `xargs` connect programs into composable administration pipelines.

## Core Rule

Remember redirections evaluate left to right (`> file 2>&1` merges both streams into `file`), use `sudo tee` when writing privileged files from a pipeline, and always pair `find -print0` with `xargs -0` for arbitrary filenames.

## Key Steps

1. Silence noisy error messages during a search by sending stderr to the bit bucket: `find / -name '*.conf' 2>/dev/null`.
2. Capture both normal output and errors into one log with `backup.sh > backup.log 2>&1`.
3. Write output to a root-owned file from a non-root pipeline with `echo 'vm.swappiness=10' | sudo tee /etc/sysctl.d/99-swap.conf`.
4. Preview the matched files without deleting them by piping into GNU `xargs -0 printf '%q\n'` (`find . -type f -name '*.tmp' -print0 | xargs -0 printf '%q\n'`), which shell-escapes spaces, quotes, and embedded newlines so each argument prints unambiguously on its own line.
5. Once the previewed paths match, run the deletion command with NUL delimiters: `find . -type f -name '*.tmp' -print0 | xargs -0 rm -v` (add `-p` to prompt before each batch; `-t` prints each command while still running it).

## Watch Out

Running `sudo echo '10.0.0.5 db' >> /etc/hosts` fails with `Permission denied` even with `sudo`, because your **unprivileged shell** opens `>> /etc/hosts` before launching `sudo echo`. Instead, pipe into `sudo tee -a /etc/hosts >/dev/null` so the privileged `tee` process opens the file.

## Diagrams

![A left-to-right flowchart: Command outputs fd 1 stdout and fd 2 stderr; 2>&1 merges them; tee writes one copy to run.log and pipes the other into xargs.](./assets/diagrams/streams-pipes-tee-and-xargs-picture-1.svg)

## Connections

- **Interactive lesson:** [Streams, redirection, tee, and xargs on Quarry School](https://quarry.school/courses/linux/architecture-files-and-streams/streams-pipes-tee-and-xargs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/architecture-files-and-streams/streams-pipes-tee-and-xargs.md)
- **Previous in unit:** [Find files and read man pages](./finding-files-and-reading-manuals.md)
- **Builds on:** [Find files and read man pages](../../linux/architecture-files-and-streams/finding-files-and-reading-manuals.md) — Pairing find -print0 with xargs -0 feeds live search results safely across paths containing spaces, quotes, or newlines.
- **Builds on:** [Streams, redirection, and pipes](../../git-and-command-line/the-unix-shell/streams-redirection-and-pipes.md) — Standard streams stdin (0), stdout (1), and stderr (2) underpin redirection, pipes, and tee.
- **Comes back in:** [Regex, grep, sed, and awk pipelines](../../linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines.md) — Pipes connect grep, awk, sort, and uniq into streaming log-aggregation chains.
