---
id: ed88c464-bbd3-548b-be41-e3581eef36eb
slug: regex-grep-sed-and-awk-pipelines
title: Regex, grep, sed, and awk pipelines
summary: 'Linux log analysis and configuration transforms use streaming text filters driven by **regular
  expressions**: `grep -E` filters matching lines, `sed` edits lines as they pass through a stream, `awk`
  splits each line...'
extractiveSummary: 'Linux log analysis and configuration transforms use streaming text filters driven
  by **regular expressions**: `grep -E` filters matching lines, `sed` edits lines as they pass through
  a stream, `awk` splits each line...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - editors-text-and-shell-scripts
tags:
- computing
- distilled-summary
- editors-text-and-shell-scripts
- linux
- quarry-school
relationships:
  prerequisites: &id001
  - linux/editors-text-and-shell-scripts/environment-variables-and-profiles
  - linux/architecture-files-and-streams/streams-pipes-tee-and-xargs
  - git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/editors-text-and-shell-scripts/writing-safe-bash-scripts
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Regex, grep, sed, and awk pipelines

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Editors, text, and shell scripts on [Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux log analysis and configuration transforms use streaming text filters driven by **regular expressions**: `grep -E` filters matching lines, `sed` edits lines as they pass through a stream, `awk` splits each line into numbered fields (`$1`, `$2`, `$NF`) for columnar logic and arithmetic, and `cut`, `sort`, and `uniq -c` group and count extracted values.

## Core Rule

Single-quote regex, `sed`, and `awk` programs so the shell leaves `$1` and `*` literal, run `LC_ALL=C sort | LC_ALL=C uniq -c` to count byte-for-byte distinct lines across the whole input (appending `sort -rn` to rank by descending count), and preview `sed` output on stdout before modifying files in place.

## Key Steps

1. Filter lines with Extended Regex using `grep -E '^(ERROR|CRIT) ' /var/log/app.log` (add `-n` for line numbers, `-i` for case-insensitive, `-v` to invert).
2. Substitute paths in `sed` using `|` as delimiter: `sed 's|/opt/old|/opt/new|g' app.conf` (add `-i.bak` only after verifying stdout).
3. Group and count rows with status `500` by request path with `awk`: `awk '$9 == 500 { count[$7]++ } END { for (p in count) print count[p], p }' access.log` (or sum a numeric column such as `$3` with `s += $3`).
4. Slice fixed-delimiter columns with `cut -d: -f1,6 /etc/passwd`.
5. Count and rank the most frequent values using `LC_ALL=C sort | LC_ALL=C uniq -c | sort -rn | head -n 10`.

## Watch Out

Double-quoting an `awk` script (`awk "{ print $1 }"`) causes Bash to expand `$1` to the shell's first positional parameter before `awk` runs; when `$1` is empty, `awk` executes `{ print }` and prints the entire line (`$0`) instead of column 1 (and if `$1` is non-empty, `awk` evaluates that expanded token instead). Wrap `awk` programs in single quotes (`awk '{ print $1 }'`), and note that `sed -i` syntax differs between GNU Linux (`sed -i` without a backup suffix) and BSD/macOS (`sed -i ''` for no backup), while supplying a suffix such as `sed -i.bak` works on both.

## Diagrams

![Six-stage horizontal pipeline flowchart from Raw logs through grep -E, awk fields, sort, uniq -c, to sort -rn.](./assets/diagrams/regex-grep-sed-and-awk-pipelines-picture-1.svg)

## Connections

- **Interactive lesson:** [Regex, grep, sed, and awk pipelines on Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines.md)
- **Previous in unit:** [Environment, PATH, and shell startup](./environment-variables-and-profiles.md)
- **Next in unit:** [Defensive Bash scripts and debugging](./writing-safe-bash-scripts.md)
- **Builds on:** [Streams, redirection, tee, and xargs](../../linux/architecture-files-and-streams/streams-pipes-tee-and-xargs.md) — Pipes connect grep, awk, sort, and uniq into streaming log-aggregation chains.
- **Builds on:** [Search text and write shell scripts](../../git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md) — Single-purpose Unix filters process text one record at a time over standard streams and compose through pipes.
- **Comes back in:** [Defensive Bash scripts and debugging](../../linux/editors-text-and-shell-scripts/writing-safe-bash-scripts.md) — Handling grep's exit status 1 on zero matches is essential when running under set -e.
