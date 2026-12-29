---
id: 68745e16-ef60-59c1-bb85-08c5c89f5459
slug: searching-filtering-and-small-shell-scripts
title: Search text and write shell scripts
summary: 'Unix text tools are small, single-purpose commands that you combine through pipes: `find` locates
  files by name or type, `grep` filters matching lines, and `sort`, `uniq`, `wc`, `head`, `tail`, and
  `xargs` summarize...'
extractiveSummary: 'Unix text tools are small, single-purpose commands that you combine through pipes:
  `find` locates files by name or type, `grep` filters matching lines, and `sort`, `uniq`, `wc`, `head`,
  `tail`, and `xargs` summarize...'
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
  - git-and-command-line/the-unix-shell/streams-redirection-and-pipes
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references: []
  seeAlso:
  - linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines
  - linux/editors-text-and-shell-scripts/writing-safe-bash-scripts
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Search text and write shell scripts

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → The Unix shell on [Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Unix text tools are small, single-purpose commands that you combine through pipes: `find` locates files by name or type, `grep` filters matching lines, and `sort`, `uniq`, `wc`, `head`, `tail`, and `xargs` summarize results. Saving a command sequence in a file with a **shebang** line turns it into a reusable shell script.

## Core Rule

Build filter pipelines one stage at a time (`find` for files, `grep` for text, `sort | uniq -c` for frequency counts), and wrap repeatable scripts with `#!/usr/bin/env bash`, `set -euo pipefail`, and quoted `"$1"` arguments.

## Key Steps

1. Locate files with `find . -type f -name "*.log"` and search inside files with `grep -rn "ERROR" src/`.
2. Sort lines before deduplicating or counting: `sort tags.txt | uniq -c | sort -nr | head -n 5`.
3. Pass filenames from `find` to another tool using null delimiters so a name containing spaces stays one argument: `find src -name "*.txt" -print0 | xargs -0 wc -l`.
4. Create a script such as `report.sh` starting with `#!/usr/bin/env bash` and `set -euo pipefail`, quoting every variable such as `"$1"`.
5. Run `chmod u+x report.sh` and execute it with `./report.sh app.log`.

## Watch Out

Running `uniq` without `sort` misses non-adjacent duplicates, and piping `find ... | xargs rm` breaks if any filename contains a space because default `xargs` splits on whitespace. Always put `sort` before `uniq`, and pair `find ... -print0` with `xargs -0` (or `find ... -exec ... +`) whenever filenames might contain spaces.

## Diagrams

![A top-down pipeline flowchart: grep ERROR log feeds into sort lines, then uniq -c count, then sort -nr rank, then head top.](./assets/diagrams/searching-filtering-and-small-shell-scripts-picture-1.svg)

## Connections

- **Interactive lesson:** [Search text and write shell scripts on Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md)
- **Previous in unit:** [Streams, redirection, and pipes](./streams-redirection-and-pipes.md)
- **Builds on:** [Streams, redirection, and pipes](../../git-and-command-line/the-unix-shell/streams-redirection-and-pipes.md) — Filter pipelines pass stdout from one text command directly into the next through pipes.
- **Builds on:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — Setting the execute bit with chmod u+x lets you run a shell script directly as ./summarize.sh.
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Small scripts combine strict exit-code handling (set -euo pipefail) with double-quoted positional variables.
- **Comes back in:** [Regex, grep, sed, and awk pipelines](../../linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines.md) — Single-purpose Unix filters process text one record at a time over standard streams and compose through pipes.
- **Comes back in:** [Defensive Bash scripts and debugging](../../linux/editors-text-and-shell-scripts/writing-safe-bash-scripts.md) — Defensive Bash scripts build on shebangs, strict mode, and double-quoted argument handling.
