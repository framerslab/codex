---
id: fdc3a84c-57c7-5812-a2a9-96b2a13cd0b6
slug: resolving-merge-conflicts
title: Resolve merge conflicts
summary: A **merge conflict** happens when a three-way merge sees two branches that modified overlapping
  lines since their common ancestor, or when one branch edited a file the other deleted.
extractiveSummary: A **merge conflict** happens when a three-way merge sees two branches that modified
  overlapping lines since their common ancestor, or when one branch edited a file the other deleted.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - git-and-command-line
  - branching-merging-and-collaboration
tags:
- branching-merging-and-collaboration
- computing
- distilled-summary
- git-and-command-line
- quarry-school
relationships:
  prerequisites: &id001
  - git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging
  - git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests
  - git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Resolve merge conflicts

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Branching, merging, and collaboration on [Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **merge conflict** happens when a three-way merge sees two branches that modified overlapping lines since their common ancestor, or when one branch edited a file the other deleted. Git never guesses which change wins: it pauses the merge, inserts conflict markers into the affected files, and waits for your resolution.

## Core Rule

Run `git status` to find unmerged files, edit each file to keep the right final code and remove all `<<<<<<<`, `=======`, and `>>>>>>>` markers, run `git add` on each resolved file, and finish with `git commit` (or cancel with `git merge --abort`).

## Key Steps

1. Run `git status` when `git merge` reports `CONFLICT` and inspect the files listed under `Unmerged paths`.
2. Open the first conflicted file in your editor and read both sides around `=======` (`HEAD` above, incoming branch below).
3. Edit the file to keep `HEAD`, keep the incoming side, or combine lines from both.
4. Delete every `<<<<<<<`, `=======`, and `>>>>>>>` marker line and verify unstaged edits with `git diff --check`.
5. Stage each resolved file with `git add filename`, then verify staged changes with `git diff --cached --check`.

## Watch Out

Never run `git add` while conflict markers remain in the file: Git treats `git add` as the resolution signal and records literal `<<<<<<< HEAD` lines in the commit. Run `git diff --check` before staging and `git diff --cached --check` after `git add` (before committing) to list any remaining conflict markers, and start merges from a clean working tree so `git merge --abort` has no unstaged edits to reconcile when restoring the pre-merge state.

## Diagrams

![Git commit graph showing main and fix diverging from base with incompatible commits fix edit and main edit, followed by the completed merge commit joining fix into main.](./assets/diagrams/resolving-merge-conflicts-picture-1.svg)

## Connections

- **Interactive lesson:** [Resolve merge conflicts on Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts.md)
- **Previous in unit:** [Branches, HEAD, tags, and merging](./branches-head-tags-and-merging.md)
- **Next in unit:** [Remotes, forks, and pull requests](./remotes-forks-and-pull-requests.md)
- **Builds on:** [Branches, HEAD, tags, and merging](../../git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md) — Merge conflicts arise when a three-way merge compares two diverged branches against their common ancestor.
- **Builds on:** [Quoting, exit codes, and editors](../../git-and-command-line/the-unix-shell/quoting-exit-codes-help-and-terminal-editors.md) — Resolving conflict blocks uses a terminal editor like nano or vim to keep the right lines and remove markers.
- **Comes back in:** [Rebase and cherry-pick commits](../../git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely.md) — Conflicts during rebase replay are resolved by editing out markers and staging with git add before continuing.
