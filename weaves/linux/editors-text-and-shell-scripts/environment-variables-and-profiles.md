---
id: 0cf3ed74-84be-5085-8beb-00ad8928d596
slug: environment-variables-and-profiles
title: Environment, PATH, and shell startup
summary: 'Every Bash session keeps two scopes of named settings: local **shell variables** visible only
  inside that shell, and exported **environment variables** (`export NAME=value`) inherited by every child
  process it launches.'
extractiveSummary: 'Every Bash session keeps two scopes of named settings: local **shell variables** visible
  only inside that shell, and exported **environment variables** (`export NAME=value`) inherited by every
  child process it launches.'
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
  - linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  - linux/processes-services-and-packages/journalctl-cron-and-timers
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/editors-text-and-shell-scripts/regex-grep-sed-and-awk-pipelines
  - backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Environment, PATH, and shell startup

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Editors, text, and shell scripts on [Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/environment-variables-and-profiles/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/environment-variables-and-profiles.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every Bash session keeps two scopes of named settings: local **shell variables** visible only inside that shell, and exported **environment variables** (`export NAME=value`) inherited by every child process it launches. Which dotfiles load those variables, `PATH` entries, and aliases depends on whether Bash starts as a **login shell** or an **interactive non-login shell**.

## Core Rule

Put one-time login environment exports (`PATH`, `EDITOR`) in the first readable file Bash selects from `~/.bash_profile`, `~/.bash_login`, and `~/.profile` (or in a file that selected profile sources), put interactive prompt settings, aliases, and functions in `~/.bashrc`, and do not assume non-interactive `cron` or `systemd` jobs read either file.

## Key Steps

1. Inspect exported environment variables with `env` or print one variable with `printenv PATH`.
2. Pass a variable to one command without changing your shell environment by prefixing it: `LC_ALL=C sort data.txt`.
3. Check whether a command name resolves to an alias, shell function, builtin, or disk executable with `type -a ls`.
4. Prepend a personal tools directory to `PATH` in your login profile with `export PATH="$HOME/.local/bin:$PATH"`, noting that executables placed in `$HOME/.local/bin` take precedence over system binaries of the same name.
5. Apply edits to `~/.bashrc` in your active terminal without logging out by running `source ~/.bashrc` (not `bash ~/.bashrc`, which runs in a child shell that exits when finished).

## Watch Out

Creating a readable `~/.bash_profile` on Ubuntu or Debian stops Bash from reading `~/.profile` at login, skipping any `PATH` additions defined only in `~/.profile` unless `~/.bash_profile` sources it.

## Diagrams

![Flowchart comparing Bash startup paths: SSH login shell reads /etc/profile (if readable), then first readable of ~/.bash_profile, ~/.bash_login, or ~/.profile (optionally sourcing ~/.bashrc); interactive non-login tab reads ~/.bashrc directly.](./assets/diagrams/environment-variables-and-profiles-picture-1.svg)

## Connections

- **Interactive lesson:** [Environment, PATH, and shell startup on Quarry School](https://quarry.school/courses/linux/editors-text-and-shell-scripts/environment-variables-and-profiles/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/editors-text-and-shell-scripts/environment-variables-and-profiles.md)
- **Previous in unit:** [Terminal editing with vim and nano](./vim-modal-editing-and-nano.md)
- **Next in unit:** [Regex, grep, sed, and awk pipelines](./regex-grep-sed-and-awk-pipelines.md)
- **Builds on:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — PATH lookup and exported environment variables govern how interactive shells locate programs.
- **Builds on:** [Logs with journalctl, cron, timers](../../linux/processes-services-and-packages/journalctl-cron-and-timers.md) — Scheduled cron and systemd services skip interactive shell startup files and need explicit paths.
- **Comes back in:** [Config, secrets, graceful shutdown](../../backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md) — Twelve-Factor services inject environment-specific config and secrets strictly through env vars.
