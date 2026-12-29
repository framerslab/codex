---
id: 19b5cb81-6e58-58aa-a2e0-f110ed1c7b80
slug: reflog-recovery-and-git-bisect
title: Recover with reflog and git bisect
summary: '`git reflog` reads Git''s local log of recent `HEAD` and branch pointer positions, listing commit
  hashes that remain in the local object database until garbage collection expires unreferenced entries,
  while `git bisect`...'
extractiveSummary: '`git reflog` reads Git''s local log of recent `HEAD` and branch pointer positions,
  listing commit hashes that remain in the local object database until garbage collection expires unreferenced
  entries, while `git bisect`...'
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
  - git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Recover with reflog and git bisect

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Recovery and workflows on [Quarry School](https://quarry.school/courses/git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

`git reflog` reads Git's local log of recent `HEAD` and branch pointer positions, listing commit hashes that remain in the local object database until garbage collection expires unreferenced entries, while `git bisect` runs binary search across commit history between a known `good` commit and a `bad` commit.

## Core Rule

Run `git reflog` and `git switch -c rescue HASH` to restore lost commits; run `git bisect start`, mark `git bisect bad` and `git bisect good`, test manually or automate with `git bisect run ./check.sh`, and always finish with `git bisect reset`.

## Key Steps

1. After a `git reset --hard` or deleted branch whose tip `HEAD` previously visited, run `git reflog` to inspect recent `HEAD@{n}` entries and locate the prior commit hash (for a deleted branch tip that was never checked out, use `git fsck --lost-found` to find dangling commits).
2. Create a branch at that commit hash with `git switch -c rescue HASH`.
3. To bisect a regression across history, start a session with `git bisect start`, then mark the broken commit (`git bisect bad`) and an older working commit or tag (`git bisect good v1.0`).
4. Either test each checked-out midpoint commit manually and then record the result with `git bisect good` or `git bisect bad` until one commit remains, or automate the same loop with `git bisect run ./check_bug.sh` (exit `0` = good, `1` to `127` except `125` = bad, `125` = skip, `128` or greater = abort).
5. Run `git bisect reset` once the first bad commit is printed, or if the search aborts early, so Git exits detached `HEAD` and returns to your original branch.

## Watch Out

Do not expect `git reflog` to list uncommitted edits overwritten by `git reset --hard`: the reflog records only commits that `HEAD` pointed to. Unstaged edits never added to Git are lost, and while an unreferenced staged blob may survive until pruning and appear via `git fsck --lost-found` (and a blob already referenced by a commit remains in that commit), neither restores the staged index snapshot. Run `git bisect reset` after isolating the culprit so Git does not remain in detached `HEAD` mode on an older commit.

## Diagrams

![Top-down flowchart showing git bisect on linear range c1 good..c8 bad, testing balanced candidate c4, branching on good to Keep c5..c8 and on bad to Keep c2..c4.](./assets/diagrams/reflog-recovery-and-git-bisect-picture-1.svg)

## Connections

- **Interactive lesson:** [Recover with reflog and git bisect on Quarry School](https://quarry.school/courses/git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/recovery-and-workflows/reflog-recovery-and-git-bisect.md)
- **Previous in unit:** [Restore, revert, reset, and stash](./restore-revert-reset-and-stash.md)
- **Builds on:** [Restore, revert, reset, and stash](../../git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash.md) — git reflog rescues commits lost to git reset --hard while leaving uncommitted edits unrecoverable.
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Automated git bisect run classifies each commit by exit code: 0 means good, 1-127 except 125 mean bad, 125 skips the commit, and 128 or greater aborts the search.
