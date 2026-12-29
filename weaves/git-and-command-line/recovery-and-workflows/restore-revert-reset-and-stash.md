---
id: 9db04105-2518-567c-9a75-fad5fef6b4e1
slug: restore-revert-reset-and-stash
title: Restore, revert, reset, and stash
summary: 'Picking the right Git undo command depends on two questions: has the change been committed yet,
  and has that commit already been shared with others?'
extractiveSummary: 'Picking the right Git undo command depends on two questions: has the change been committed
  yet, and has that commit already been shared with others?'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - git-and-command-line
  - recovery-and-workflows
tags:
- computing
- distilled-summary
- git-and-command-line
- quarry-school
- recovery-and-workflows
relationships:
  prerequisites: &id001
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  - git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Restore, revert, reset, and stash

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Recovery and workflows on [Quarry School](https://quarry.school/courses/git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picking the right Git undo command depends on two questions: has the change been committed yet, and has that commit already been shared with others? Uncommitted changes use `git restore` or `git stash`, shared commits are undone forward with `git revert`, and private local commits use `git reset` or `git commit --amend`.

## Core Rule

Use `git restore --staged` (or a path-specific `git reset HEAD -- <file>`) to unstage without moving the branch, `git restore` to discard working edits, `git stash push -m` to shelve unfinished work, `git commit --amend` or a branch-moving `git reset` to rewrite unpublished history, and `git revert` to undo changes on a shared branch while preserving its history.

## Key Steps

1. Run `git status` first to check whether changes are untracked, unstaged, staged, or committed relative to your configured upstream, and confirm via your remote or PR whether any commit has already been shared before choosing `reset` or `revert`.
2. Unstage a file without losing edits using `git restore --staged path/to/file`.
3. Shelve unfinished tracked edits before switching branches with `git stash push -m "wip note"`, inspect them with `git stash list`, and restore with `git stash pop` (drops the entry only if it applies without conflicts) or `git stash apply` (keeps the entry).
4. Fix the latest unpushed commit message or include a forgotten staged file with `git commit --amend`.
5. Step back one local unpushed commit while keeping edits using `git reset --soft HEAD~1` (leaves the index and working tree unchanged, so the staged diff is whatever differs between the existing index and the new `HEAD`) or `git reset --mixed HEAD~1` (resets the index to `HEAD~1` so changes stay unstaged in the working tree).

## Watch Out

Do not run `git reset --hard` or `git restore <file>` (without `--staged`) on uncommitted work you want to keep: unstaged edits that were never added to Git are overwritten immediately, and neither unstaged edits nor staged index contents are recorded in `git reflog` (Git writes staged file contents as unreferenced blob objects until garbage collection prunes them, which `git fsck --lost-found` lists). Plain `git stash` skips untracked files unless `-u` (`--include-untracked`) is passed.

## Diagrams

![Top-down flowchart decision tree: Committed? No leads to restore or stash; Yes leads to Shared?, where Yes leads to git revert and No leads to git reset.](./assets/diagrams/restore-revert-reset-and-stash-picture-1.svg)

## Connections

- **Interactive lesson:** [Restore, revert, reset, and stash on Quarry School](https://quarry.school/courses/git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash.md)
- **Next in unit:** [Recover with reflog and git bisect](./reflog-recovery-and-git-bisect.md)
- **Builds on:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — Choosing restore, reset, or revert depends on which of Git's three areas (working tree, staging, repo) holds the change.
- **Builds on:** [Remotes, forks, and pull requests](../../git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md) — Commits already pushed to a shared remote branch must be undone forward with git revert rather than rewritten.
- **Comes back in:** [Recover with reflog and git bisect](../../git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect.md) — git reflog rescues commits lost to git reset --hard while leaving uncommitted edits unrecoverable.
