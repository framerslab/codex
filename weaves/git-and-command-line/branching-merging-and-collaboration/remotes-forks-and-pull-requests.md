---
id: d8cf0637-9fdc-52a3-8d0e-8de8fc44327d
slug: remotes-forks-and-pull-requests
title: Remotes, forks, and pull requests
summary: A Git **remote** is a named URL bookmark for another copy of a repository, typically `origin`
  for your clone or fork and `upstream` for the original project.
extractiveSummary: A Git **remote** is a named URL bookmark for another copy of a repository, typically
  `origin` for your clone or fork and `upstream` for the original project.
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
  - git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  - git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely
  - git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Remotes, forks, and pull requests

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Branching, merging, and collaboration on [Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A Git **remote** is a named URL bookmark for another copy of a repository, typically `origin` for your clone or fork and `upstream` for the original project. Collaboration separates fetching commits into read-only remote-tracking branches from merging them locally, and pull requests present branch diffs for review before merging.

## Core Rule

Use `git fetch` to update remote-tracking branches before integrating, `git push -u origin branch` to publish a branch with upstream tracking, and subsequent `git push` commands on that branch to update an open pull request.

## Key Steps

1. Clone your fork with `git clone git@github.com:alex/app.git`, enter the cloned folder with `cd app`, and verify remotes with `git remote -v`.
2. Register the shared repository as `upstream`: `git remote add upstream git@github.com:org/app.git`.
3. Download upstream updates without touching local files using `git fetch upstream`.
4. Start a feature branch from the latest upstream base: `git switch -c fix-parser upstream/main`.
5. Commit your changes and publish the branch with tracking set: `git push -u origin fix-parser`.

## Watch Out

`git pull` is not a read-only check: it runs `git fetch` and immediately merges or rebases into the current branch, producing merge conflicts if local and remote commits have diverged. Do not commit pull-request changes directly onto `main` in a fork, because the fork's `main` then diverges from `upstream/main` on future syncs.

## Diagrams

![Sequence diagram across Local, Fork, and Upstream showing fetch upstream from Upstream to Local, push origin feat to Fork, open pull request to Upstream, review comments back to Local, push fix to PR on Fork, and merge into main on Upstream.](./assets/diagrams/remotes-forks-and-pull-requests-picture-1.svg)

## Connections

- **Interactive lesson:** [Remotes, forks, and pull requests on Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md)
- **Previous in unit:** [Resolve merge conflicts](./resolving-merge-conflicts.md)
- **Next in unit:** [Rebase and cherry-pick commits](./rebasing-and-cherry-picking-safely.md)
- **Builds on:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — Pushing to a remote repository over SSH authenticates using the SSH public and private key pair.
- **Builds on:** [Branches, HEAD, tags, and merging](../../git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md) — An open pull request tracks a branch pointer, so pushing new commits on that branch updates the review.
- **Comes back in:** [Rebase and cherry-pick commits](../../git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely.md) — --force-with-lease compares the remote branch against your local remote-tracking ref before replacing it.
- **Comes back in:** [Restore, revert, reset, and stash](../../git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash.md) — Commits already pushed to a shared remote branch must be undone forward with git revert rather than rewritten.
