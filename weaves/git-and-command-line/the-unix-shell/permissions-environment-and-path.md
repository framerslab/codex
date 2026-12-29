---
id: 4d271175-381d-59da-8169-f13279410226
slug: permissions-environment-and-path
title: File permissions, env, and PATH
summary: 'Every Unix file carries nine permission bits divided into three groups: owner, group, and others,
  each granting read (`r`), write (`w`), or execute (`x`) access.'
extractiveSummary: 'Every Unix file carries nine permission bits divided into three groups: owner, group,
  and others, each granting read (`r`), write (`w`), or execute (`x`) access.'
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
  - git-and-command-line/the-unix-shell/navigating-paths-and-managing-files
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  - git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  - linux/users-permissions-and-access/permissions-umask-and-acls
  - linux/editors-text-and-shell-scripts/environment-variables-and-profiles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# File permissions, env, and PATH

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → The Unix shell on [Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/permissions-environment-and-path/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/permissions-environment-and-path.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every Unix file carries nine permission bits divided into three groups: owner, group, and others, each granting read (`r`), write (`w`), or execute (`x`) access. When you type a command name without a slash, the shell checks the colon-separated directories stored in your `PATH` environment variable in order to locate the program.

## Core Rule

Change permissions with `chmod` using symbolic flags (`+x`, `go-rwx`) or octal sums (`r=4`, `w=2`, `x=1`), and run scripts in the current folder as `./script.sh` to specify the current directory explicitly whether or not `PATH` includes `.`.

## Key Steps

1. Inspect modes with `ls -l file` and read the three triads: owner, group, others.
2. Make a script runnable for everyone with `chmod a+x script.sh` (explicit `a` ignores `umask`, unlike bare `+x`) or set exact bits with `chmod 755 script.sh`.
3. Lock down a private key or secret file to owner-only read/write using `chmod 600 secret.key`.
4. Check which executable a name resolves to with `command -v python3` and inspect `echo "$PATH"`.
5. Add a personal bin folder for the current session with `export PATH="$HOME/bin:$PATH"`.

## Watch Out

Writing `PATH=/home/alex/bin` without `:$PATH` overwrites your entire search path so even `ls` and `git` report `command not found` until you restore `PATH` or open a new shell. Always prepend or append to the existing value: `export PATH="$HOME/bin:$PATH"`. Also remember that `chmod 777` gives every user write access and should never be used to fix permission errors.

## Diagrams

![A top-down flowchart: running git checks /usr/local/bin first; on not here, it checks /usr/bin; on found with execute permission, it runs /usr/bin/git.](./assets/diagrams/permissions-environment-and-path-picture-1.svg)

## Connections

- **Interactive lesson:** [File permissions, env, and PATH on Quarry School](https://quarry.school/courses/git-and-command-line/the-unix-shell/permissions-environment-and-path/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/the-unix-shell/permissions-environment-and-path.md)
- **Previous in unit:** [Navigate paths and manage files](./navigating-paths-and-managing-files.md)
- **Next in unit:** [Quoting, exit codes, and editors](./quoting-exit-codes-help-and-terminal-editors.md)
- **Builds on:** [Navigate paths and manage files](../../git-and-command-line/the-unix-shell/navigating-paths-and-managing-files.md) — Running a local script requires an explicit relative path containing a slash such as ./deploy.sh.
- **Comes back in:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Double quotes preserve spaces while still expanding environment variables such as $VAR.
- **Comes back in:** [Search text and write shell scripts](../../git-and-command-line/the-unix-shell/searching-filtering-and-small-shell-scripts.md) — Setting the execute bit with chmod u+x lets you run a shell script directly as ./summarize.sh.
- **Comes back in:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — Locking down an SSH private key on disk requires owner-only chmod 600 file permissions.
- **Comes back in:** [Permissions, umask, and POSIX ACLs](../../linux/users-permissions-and-access/permissions-umask-and-acls.md) — Octal and symbolic rwx modes extend directly to directory traversal, umask, and POSIX ACLs.
- **Comes back in:** [Environment, PATH, and shell startup](../../linux/editors-text-and-shell-scripts/environment-variables-and-profiles.md) — PATH lookup and exported environment variables govern how interactive shells locate programs.
