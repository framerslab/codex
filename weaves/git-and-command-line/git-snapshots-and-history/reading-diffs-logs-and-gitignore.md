---
id: a242b12b-b602-56f7-b727-6da35d6fcfde
slug: reading-diffs-logs-and-gitignore
title: Read diffs, commit logs, and .gitignore
summary: 'Three Git features inspect history and control untracked files: `git diff` compares line changes
  across the working tree, staging area, and `HEAD`; `git log` lists past commit snapshots in reverse
  chronological order...'
extractiveSummary: 'Three Git features inspect history and control untracked files: `git diff` compares
  line changes across the working tree, staging area, and `HEAD`; `git log` lists past commit snapshots
  in reverse chronological order...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - git-and-command-line
  - git-snapshots-and-history
tags:
- computing
- distilled-summary
- git-and-command-line
- git-snapshots-and-history
- quarry-school
relationships:
  prerequisites: &id001
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Read diffs, commit logs, and .gitignore

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Git snapshots and history on [Quarry School](https://quarry.school/courses/git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Three Git features inspect history and control untracked files: `git diff` compares line changes across the working tree, staging area, and `HEAD`; `git log` lists past commit snapshots in reverse chronological order; and `.gitignore` lists path patterns that Git leaves out of untracked status output and wildcard staging.

## Core Rule

Run `git diff` for unstaged edits, `git diff --staged` for staged edits about to be committed, `git log --oneline -n 5` for compact history, and `.gitignore` to list untracked path patterns.

## Key Steps

1. Inspect unstaged working-tree edits with `git diff`, reading `-` lines as removed and `+` lines as added.
2. After staging with `git add`, verify the exact snapshot going into the next commit using `git diff --staged`.
3. Browse recent history with `git log --oneline -n 10` or inspect a single commit's diff with `git show 7f3a19c`.
4. Create a `.gitignore` file at the repository root listing patterns like `*.log`, `dist/`, and `.env`, then commit `.gitignore` itself.
5. If a file was committed before being added to `.gitignore`, untrack it while keeping the local copy on disk using `git rm --cached .env`.

## Watch Out

Adding a pattern like `.env` to `.gitignore` does NOT stop Git from tracking a file that was already committed earlier. `.gitignore` applies only to untracked files. To stop tracking an already-committed file without deleting it from your disk, run `git rm --cached .env` and commit that removal (and rotate any secret that entered history).

## Diagrams

![A top-down flowchart: Working tree connects via git diff to Staging area, which connects via diff --staged to Last commit HEAD; beside it, Untracked file connects via .gitignore to Ignored by Git.](./assets/diagrams/reading-diffs-logs-and-gitignore-picture-1.svg)

## Connections

- **Interactive lesson:** [Read diffs, commit logs, and .gitignore on Quarry School](https://quarry.school/courses/git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore.md)
- **Previous in unit:** [Configure Git, SSH keys, and commits](./git-config-ssh-keys-and-commits.md)
- **Builds on:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — git diff and git diff --staged compare changes across Git's working tree, staging area, and HEAD commit.
- **Comes back in:** [Branches, HEAD, tags, and merging](../../git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md) — git log --oneline --graph visualizes the fast-forward and three-way merge shapes created by branching.
