---
id: 135b3b07-008e-5919-8260-01789b2f2014
slug: vim-modal-editing-and-nano
title: Terminal editing with vim and nano
summary: Over an SSH session with no graphical desktop, configuration edits happen inside a **terminal
  text editor**, most commonly **nano** (a modeless editor) or **vim** (or `vi`, present on most Unix
  hosts, using **modal...
extractiveSummary: Over an SSH session with no graphical desktop, configuration edits happen inside a
  **terminal text editor**, most commonly **nano** (a modeless editor) or **vim** (or `vi`, present on
  most Unix hosts, using **modal...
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
  - linux/users-permissions-and-access/special-bits-sudo-and-pam
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/editors-text-and-shell-scripts/environment-variables-and-profiles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Terminal editing with vim and nano

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Editors, text, and shell scripts on [Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Over an SSH session with no graphical desktop, configuration edits happen inside a **terminal text editor**, most commonly **nano** (a modeless editor) or **vim** (or `vi`, present on most Unix hosts, using **modal editing**).

## Core Rule

Set `export EDITOR=vim` (and `export VISUAL=vim` where tools such as `crontab -e` or `visudo` prefer `VISUAL` over `EDITOR`), open root-owned system files with `sudoedit` rather than running the editor as `root`, and in `vim` return to Normal mode before issuing `:w`, `:wq`, or `:q!` commands (or use `nano` when available).

## Key Steps

1. Choose your default terminal editor in the shell with `export EDITOR=vim` and `export VISUAL=vim` (or override both for a single root-owned edit with `VISUAL=nano EDITOR=nano sudoedit /etc/hosts`).
2. From a shell prompt, open a writable file at a specific line in `vim` with `vim +42 ~/app.conf` (use `sudoedit` for root-owned files) and press `/` followed by a word and `Enter` to search (`n` next match).
3. In `vim`, press `i` to insert before the cursor (or `o` to open a new line below), type changes, and press `Esc` to return to Normal mode.
4. In `vim` Normal mode, delete a line with `dd`, duplicate a line with `yy` then `p`, and undo edits step by step with `u` (`Ctrl+R` redoes).
5. From `vim` Normal mode, type `:%s/8080/9090/gc` and press `Enter` (`:` enters Command-line mode; `%` = whole file, `g` = all matches on each line under default settings, `c` = confirm each change).

## Watch Out

Opening a root-owned `/etc` file in `vim` without elevated privileges sets `readonly` and permits editing the in-memory buffer despite the `W10` readonly warning, until `:w` fails with `E45` and `:w!` fails with `E212: Can't open file for writing`. Pasting indented YAML or config text into `vim` with `autoindent` enabled adds extra leading spaces unless you run `:set paste` first (or use a terminal with bracketed paste). Prefer `sudoedit /etc/...` (`sudo -e`) over `sudo vim /etc/...`: whereas `sudo vim` runs the `vim` editor process itself with elevated privileges, `sudoedit` copies the file to a temporary path, launches your editor as your normal unprivileged user, and copies the modified file back with elevated privileges only after the editor exits.

## Diagrams

![Mermaid state diagram of Vim modes: Normal branches to Insert (i/a/o), Visual (v), and Command (:); Esc cancels, :w or failed commands return to Normal, and successful :wq or :q! transitions to CloseWindow (returning to Normal if another tab page exists or another non-help, non-preview window remains on this tab page, or exiting Vim when it closes the last such window on the only tab page).](./assets/diagrams/vim-modal-editing-and-nano-picture-1.svg)

## Connections

- **Interactive lesson:** [Terminal editing with vim and nano on Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano.md)
- **Next in unit:** [Environment, PATH, and shell startup](./environment-variables-and-profiles.md)
- **Builds on:** [SUID, SGID, sticky bit, sudo, PAM](../../linux/users-permissions-and-access/special-bits-sudo-and-pam.md) — Privileged administration tools such as visudo invoke the configured terminal editor.
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Terminal editing builds on vim and nano basics for fast remote configuration work.
