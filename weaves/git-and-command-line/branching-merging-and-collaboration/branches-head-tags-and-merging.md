---
id: d1e3d721-a85e-59ce-874a-b977818f8f41
slug: branches-head-tags-and-merging
title: Branches, HEAD, tags, and merging
summary: A **branch** in Git is a movable pointer to a single commit, and `HEAD` is the pointer indicating
  which branch is currently checked out.
extractiveSummary: A **branch** in Git is a movable pointer to a single commit, and `HEAD` is the pointer
  indicating which branch is currently checked out.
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
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  - git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts
  - git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Branches, HEAD, tags, and merging

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Branching, merging, and collaboration on [Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **branch** in Git is a movable pointer to a single commit, and `HEAD` is the pointer indicating which branch is currently checked out. Creating a branch writes one small reference file holding a commit hash without copying project folders, and `git merge` integrates branches through a fast-forward move or a three-way merge.

## Core Rule

Create and enter a branch with `git switch -c name`, integrate into `main` with `git switch main` and `git merge name`, clean up merged pointers with `git branch -d name`, and mark releases with annotated tags (`git tag -a`).

## Key Steps

1. Check your current branch with `git status` or `git branch` before branching.
2. Create and switch to a topic branch in one step: `git switch -c feat-cli`.
3. Stage and commit your work on `feat-cli`; `HEAD` stays attached to `feat-cli` and advances its pointer.
4. Switch back with `git switch main` and integrate changes with `git merge feat-cli`.
5. Delete the merged branch pointer with `git branch -d feat-cli`.

## Watch Out

Do not delete branches with uppercase `git branch -D` by default: unlike `-d`, which refuses to delete an unmerged branch, `-D` deletes the branch pointer regardless of merge status. Also use annotated tags (`git tag -a`) rather than lightweight tags for releases because lightweight tags omit tagger and message metadata.

## Diagrams

![Git commit graph showing main advancing through c1 and c2 v1.0, branch dev branching from c2 v1.0 to commit d1, main adding c3, and a merge dev commit joining c3 and d1 on main.](./assets/diagrams/branches-head-tags-and-merging-picture-1.svg)

## Connections

- **Interactive lesson:** [Branches, HEAD, tags, and merging on Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md)
- **Next in unit:** [Resolve merge conflicts](./resolving-merge-conflicts.md)
- **Builds on:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — Branches are movable pointers over chains of parent-linked commit snapshots.
- **Builds on:** [Read diffs, commit logs, and .gitignore](../../git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore.md) — git log --oneline --graph visualizes the fast-forward and three-way merge shapes created by branching.
- **Comes back in:** [Resolve merge conflicts](../../git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts.md) — Merge conflicts arise when a three-way merge compares two diverged branches against their common ancestor.
- **Comes back in:** [Remotes, forks, and pull requests](../../git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md) — An open pull request tracks a branch pointer, so pushing new commits on that branch updates the review.
