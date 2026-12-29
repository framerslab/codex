---
id: 679c55d1-c693-5730-a3b8-a744a3554a92
slug: rebasing-and-cherry-picking-safely
title: Rebase and cherry-pick commits
summary: '**Rebasing** and **cherry-picking** both replay changes from existing commits onto a new base,
  producing brand-new commits with new hashes and a linear history.'
extractiveSummary: '**Rebasing** and **cherry-picking** both replay changes from existing commits onto
  a new base, producing brand-new commits with new hashes and a linear history.'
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
  - git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Rebase and cherry-pick commits

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Branching, merging, and collaboration on [Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Rebasing** and **cherry-picking** both replay changes from existing commits onto a new base, producing brand-new commits with new hashes and a linear history. While `git rebase` replays an entire local branch and interactive rebase edits or combines local commits before review, `git cherry-pick` copies one specific commit onto your current branch.

## Core Rule

Rebase or squash unshared local branches (or shared branches only when everyone affected coordinates the rewrite), resolving conflicts per commit with `git add` and `git rebase --continue`; use `git cherry-pick HASH` to port one commit across branches, and prefer `git push --force-with-lease` over bare `--force`.

## Key Steps

1. Fetch remote updates first with `git fetch origin` so `origin/main` is current.
2. Switch to your private feature branch (`git switch feat`) and replay it onto `origin/main` with `git rebase origin/main`.
3. If a conflict pauses the rebase, resolve the markers, run `git add file`, and resume with `git rebase --continue` (or cancel the rebase with `git rebase --abort`).
4. Edit or combine local commits before review using `git rebase -i origin/main`, choosing `reword`, `squash`, or `fixup` on follow-up commits.
5. Update your own rewritten pull-request branch on the remote with `git push --force-with-lease`.

## Watch Out

Avoid rebasing commits on a shared branch such as `main` after teammates have fetched them unless everyone affected coordinates the rewrite: replacing their ancestors with new commit hashes can leave collaborators with diverged histories, duplicate commits, and reconciliation conflicts. Do not substitute bare `git push --force` for `git push --force-with-lease`, because `--force` overwrites the remote ref regardless of commits pushed since your last fetch; because bare `--force-with-lease` compares against the local tracking ref (which a background fetch advances), `--force-with-lease=feat:HASH` checks an explicit hash and completes the push only if the remote branch still points at `HASH`.

## Diagrams

![Git commit graph showing branch feat adding commits f1 and f2 from c1, while main advances to c2 and applies a new commit pick f2 replaying f2 onto c2.](./assets/diagrams/rebasing-and-cherry-picking-safely-picture-1.svg)

## Connections

- **Interactive lesson:** [Rebase and cherry-pick commits on Quarry School](https://quarry.school/courses/git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/branching-merging-and-collaboration/rebasing-and-cherry-picking-safely.md)
- **Previous in unit:** [Remotes, forks, and pull requests](./remotes-forks-and-pull-requests.md)
- **Builds on:** [Resolve merge conflicts](../../git-and-command-line/branching-merging-and-collaboration/resolving-merge-conflicts.md) — Conflicts during rebase replay are resolved by editing out markers and staging with git add before continuing.
- **Builds on:** [Remotes, forks, and pull requests](../../git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md) — --force-with-lease compares the remote branch against your local remote-tracking ref before replacing it.
