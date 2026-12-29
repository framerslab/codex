---
id: 778cae97-6227-5c1d-ad27-a908e822ecf3
slug: quoting-exit-codes-help-and-terminal-editors
title: Quoting, exit codes, and editors
summary: Shell quoting controls which characters the shell expands before running a command, while an
  **exit code** is the integer a finished command returns to report success (`0`) or failure (non-zero).
extractiveSummary: Shell quoting controls which characters the shell expands before running a command,
  while an **exit code** is the integer a finished command returns to report success (`0`) or failure
  (non-zero).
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
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/the-unix-shell/streams-redirection-and-pipes
  - git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts
  - git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts
  - git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect
  - linux/architecture-files-and-streams/finding-files-and-reading-manuals
  - linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Quoting, exit codes, and editors

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → The Unix shell on [Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Shell quoting controls which characters the shell expands before running a command, while an **exit code** is the integer a finished command returns to report success (`0`) or failure (non-zero). This lesson covers quoting rules, exit codes, manual pages, job control, and basic terminal editors.

## Core Rule

Quote variables in double quotes (`"$file"`) to preserve spaces while allowing expansion, use single quotes for literal text, and chain dependent steps with `&&` so the next command runs only if the preceding command exits with status `0` (a nonzero status skips the rest of a pure `&&` chain, while the script can continue after the chain).

## Key Steps

1. Wrap variable expansions in double quotes (`ls "$dir"`) and fixed patterns containing `$` or `*` in single quotes (`grep '$PATH' note.txt`).
2. Inspect the previous exit code immediately with `echo $?`, where `0` means success.
3. Chain commands that depend on prior success with `&&` (for example `mkdir dist && cp app.js dist/`), and provide a fallback with `||`.
4. Open manuals with `man command` (`/` searches, `q` quits) and interrupt stuck processes with `Ctrl+C`.
5. If Git opens `vim`, press `Esc`, then type `:wq` and Enter to save and exit (or `:cq` and Enter to return an error and cancel the Git operation reliably, even when a message is prefilled); set `git config --global core.editor nano` if you prefer `nano`.

## Watch Out

Using a semicolon (`cmd1 ; cmd2`) runs `cmd2` even when `cmd1` fails. If `cd /nonexistent ; rm -rf *` fails to change directories, the semicolon still executes `rm -rf *` inside your current folder. Always use `&&` (`cd /target && rm -rf build`) when step two depends on step one succeeding.

## Diagrams

![A top-down flowchart: Run command 1 flows into an Exit status decision; 0 success branches to Run && command, and non-zero branches to Run || fallback.](./assets/diagrams/quoting-exit-codes-help-and-terminal-editors-picture-1.svg)

## Connections

- **Interactive lesson:** [Quoting, exit codes, and editors on Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md)
- **Previous in unit:** [File permissions, env, and PATH](./permissions-environment-and-path.md)
- **Next in unit:** [Streams, redirection, and pipes](./streams-redirection-and-pipes.md)
- **Builds on:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — Double quotes preserve spaces while still expanding environment variables such as $VAR.
- **Comes back in:** [Streams, redirection, and pipes](../../git-and-command-line/the-unix-shell/streams-redirection-and-pipes.md) — Chaining sort redirection and mv with && stops immediately if sorting fails before replacing the file.
- **Comes back in:** [Search text and write shell scripts](../../git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md) — Small scripts combine strict exit-code handling (set -euo pipefail) with double-quoted positional variables.
- **Comes back in:** [Resolve merge conflicts](../../git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts.md) — Resolving conflict blocks uses a terminal editor like nano or vim to keep the right lines and remove markers.
- **Comes back in:** [Recover with reflog and git bisect](../../git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect.md) — Automated git bisect run classifies each commit by exit code: 0 means good, 1-127 except 125 mean bad, 125 skips the commit, and 128 or greater aborts the search.
- **Comes back in:** [Find files and read man pages](../../linux/architecture-files-and-streams/finding-files-and-reading-manuals.md) — Single quotes stop the shell from expanding glob wildcards before find evaluates them.
- **Comes back in:** [Terminal editing with vim and nano](../../linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano.md) — Terminal editing builds on vim and nano basics for fast remote configuration work.
