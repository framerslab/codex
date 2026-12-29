---
id: 3b50b179-85d2-559b-994f-70ba4425ef7f
slug: git-config-ssh-keys-and-commits
title: Configure Git, SSH keys, and commits
summary: Git is a distributed version control system that records a project's history as a chain of **snapshots**
  rather than per-file patch lists.
extractiveSummary: Git is a distributed version control system that records a project's history as a chain
  of **snapshots** rather than per-file patch lists.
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
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  requires: *id001
  references: []
  seeAlso:
  - git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore
  - git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging
  - git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests
  - git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash
  - linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Configure Git, SSH keys, and commits

> **Distilled Summary** — Part of [Git and the Command Line](https://quarry.school/courses/git-and-command-line/) → Git snapshots and history on [Quarry School](https://quarry.school/courses/git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Git is a distributed version control system that records a project's history as a chain of **snapshots** rather than per-file patch lists. Before recording your first commit, you configure your identity, generate an SSH key pair for authenticating to a remote host, and move file changes through the working tree, the **staging area**, and the local repository.

## Core Rule

Set `user.name` and `user.email` with `git config --global` (or omit `--global` for a single repository), share only the `.pub` SSH public key, and always check `git status` before staging (`git add`) and committing (`git commit`).

## Key Steps

1. Set your global identity, default branch, and editor: `git config --global user.name "Alex Rivera"`, `git config --global user.email "alex@example.com"`, `git config --global init.defaultBranch main`, and `git config --global core.editor nano`.
2. Generate an SSH key pair with `ssh-keygen -t ed25519 -C "alex@example.com"`, restrict the private key's permissions to owner read and write with `chmod 600 ~/.ssh/id_ed25519`, and copy only `~/.ssh/id_ed25519.pub` to your Git host.
3. Initialize a repository in your project folder with `git init`, create or edit `README.md`, and inspect its state with `git status`.
4. Stage specific files with `git add README.md`, run `git status` again to confirm what is staged, and commit with `git commit -m "Add project README"`.

## Watch Out

Editing a file again after running `git add` does NOT update the staged copy: `git commit` records the exact version from when `git add` ran, leaving the newer edit unstaged. Always run `git status` before committing, and stage the file again if you edited it after `git add`. Never paste or commit your private SSH key (`~/.ssh/id_ed25519` without `.pub`).

## Diagrams

![A top-down flowchart showing Working tree linked by git add to Staging area, linked by git commit to Local .git repo, linked by git push SSH to Remote host.](./assets/diagrams/git-config-ssh-keys-and-commits-picture-1.svg)

## Connections

- **Interactive lesson:** [Configure Git, SSH keys, and commits on Quarry School](https://quarry.school/courses/git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md)
- **Next in unit:** [Read diffs, commit logs, and .gitignore](./reading-diffs-logs-and-gitignore.md)
- **Builds on:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — Locking down an SSH private key on disk requires owner-only chmod 600 file permissions.
- **Comes back in:** [Read diffs, commit logs, and .gitignore](../../git-and-command-line/git-snapshots-and-history/reading-diffs-logs-and-gitignore.md) — git diff and git diff --staged compare changes across Git's working tree, staging area, and HEAD commit.
- **Comes back in:** [Branches, HEAD, tags, and merging](../../git-and-command-line/branching-merging-and-collaboration/branches-head-tags-and-merging.md) — Branches are movable pointers over chains of parent-linked commit snapshots.
- **Comes back in:** [Remotes, forks, and pull requests](../../git-and-command-line/branching-merging-and-collaboration/remotes-forks-and-pull-requests.md) — Pushing to a remote repository over SSH authenticates using the SSH public and private key pair.
- **Comes back in:** [Restore, revert, reset, and stash](../../git-and-command-line/recovery-and-workflows/restore-revert-reset-and-stash.md) — Choosing restore, reset, or revert depends on which of Git's three areas (working tree, staging, repo) holds the change.
- **Comes back in:** [SSH keys, tunnels, ufw, nftables](../../linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls.md) — SSH key authentication installs only the .pub file remotely while keeping the private key local.
