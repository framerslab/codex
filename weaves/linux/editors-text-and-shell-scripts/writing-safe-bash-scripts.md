---
id: 1c181664-fa5f-5962-9032-88ab7f83e5d5
slug: writing-safe-bash-scripts
title: Defensive Bash scripts and debugging
summary: A **Bash script** commonly starts with a portable **shebang** (`#!/usr/bin/env bash`), enables
  strict failure options (`set -euo pipefail`) when appropriate, quotes expansions where word splitting
  or pathname expansion...
extractiveSummary: A **Bash script** commonly starts with a portable **shebang** (`#!/usr/bin/env bash`),
  enables strict failure options (`set -euo pipefail`) when appropriate, quotes expansions where word
  splitting or pathname expansion...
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
  - linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines
  - git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts
  requires: *id001
  references:
  - git-and-command-line
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Defensive Bash scripts and debugging

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Editors, text, and shell scripts on [Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/writing-safe-bash-scripts/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/writing-safe-bash-scripts.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **Bash script** commonly starts with a portable **shebang** (`#!/usr/bin/env bash`), enables strict failure options (`set -euo pipefail`) when appropriate, quotes expansions where word splitting or pathname expansion is unintended (`"$var"`, `"$@"`), structures logic with `[[ ... ]]` conditionals, loops, and `local` function variables, and registers cleanup for temporary files with `trap`.

## Core Rule

Enable `set -euo pipefail` when a script should halt on unexpected failures and wrap commands that may legitimately exit non-zero (such as `grep` finding no matches) with `if` or `|| status=$?`; keep word splitting off by quoting expansions (especially `"$@"` and filenames) and attach temporary-directory `EXIT` cleanup immediately after `mktemp -d`.

## Key Steps

1. Start scripts with `#!/usr/bin/env bash`, enable options such as `set -euo pipefail` when appropriate, create any temporary workspace with `tmp=$(mktemp -d)`, and immediately attach `trap 'rm -rf -- "$tmp"' EXIT` so it is removed on shell exit.
2. Validate required arguments before running main work (for example, `[[ $# -ge 1 ]] || { echo "Usage: $0 DIR" >&2; exit 1; }` or assign `target="${1:?Pass a target directory}"`).
3. Quote variable expansions where word splitting or globbing would be unintended (`cp -- "$src" "$dst"`) and use `--` to end options before filenames that might start with `-`.
4. Read lines verbatim using `while IFS= read -r line; do ...; done < file`, where `IFS=` preserves leading and trailing whitespace and `-r` disables backslash escapes.
5. Debug scripts with `bash -n script.sh` (syntax check only), `bash -x script.sh` (execution trace), and `shellcheck script.sh` (static analysis).

## Watch Out

Parsing `ls` output in a loop (`for f in $(ls *.log)`) splits filenames on spaces and re-expands glob characters; loop over globs directly (`for f in *.log; do ...`) instead. Also watch for `set -e` with `grep`: `grep` exits `1` when zero lines match and `2` (or greater than `1`) on errors such as an unreadable file. Writing `matches=$(grep -c ERR app.log)` aborts under `set -e` on zero matches, while `|| true` also suppresses status `2` errors; capture the status instead (`status=0; matches=$(grep -c ERR app.log) || status=$?`) and treat `status -eq 1` as zero matches while failing on `status -gt 1`.

## Diagrams

![Flowchart of a defensive Bash script: set -euo pipefail, mktemp -d with EXIT trap registration, argument check branching to usage plus exit 1 or quoted commands, both converging on EXIT trap cleanup.](./assets/diagrams/writing-safe-bash-scripts-picture-1.svg)

## Connections

- **Interactive lesson:** [Defensive Bash scripts and debugging on Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/writing-safe-bash-scripts/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/writing-safe-bash-scripts.md)
- **Previous in unit:** [Regex, grep, sed, and awk pipelines](./regex-grep-sed-and-awk-pipelines.md)
- **Builds on:** [Regex, grep, sed, and awk pipelines](../../linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines.md) — Handling grep's exit status 1 on zero matches is essential when running under set -e.
- **Builds on:** [Search text and write shell scripts](../../git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md) — Defensive Bash scripts build on shebangs, strict mode, and double-quoted argument handling.
