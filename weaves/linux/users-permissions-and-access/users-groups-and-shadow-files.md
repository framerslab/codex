---
id: f3b6d878-2790-5db1-b9b4-f1ca30a26bfe
slug: users-groups-and-shadow-files
title: Users, groups, and shadow files
summary: Linux enforces identity by numeric **UID** (User ID) and **GID** (Group ID), while user-space
  tools translate those numbers to names through `/etc/passwd` and `/etc/group`.
extractiveSummary: Linux enforces identity by numeric **UID** (User ID) and **GID** (Group ID), while
  user-space tools translate those numbers to names through `/etc/passwd` and `/etc/group`.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - users-permissions-and-access
tags:
- computing
- distilled-summary
- linux
- quarry-school
- users-permissions-and-access
relationships:
  prerequisites: &id001
  - linux/architecture-files-and-streams/kernel-userspace-and-fhs
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/users-permissions-and-access/permissions-umask-and-acls
  - linux/users-permissions-and-access/special-bits-sudo-and-pam
  - backend-development/data-models-auth-and-access/password-hashing-and-sessions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Users, groups, and shadow files

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Users, permissions, and access on [Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/users-groups-and-shadow-files/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/users-groups-and-shadow-files.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux enforces identity by numeric **UID** (User ID) and **GID** (Group ID), while user-space tools translate those numbers to names through `/etc/passwd` and `/etc/group`. Salted password hashes are stored separately in `/etc/shadow`, whose permissions restrict reads to `root` and the `shadow` group rather than world-readable `/etc/passwd`.

## Core Rule

Manage accounts with `useradd`, `usermod -aG`, `passwd`, and `userdel` rather than hand-editing `/etc/passwd` or `/etc/shadow`, and always keep `-a` with `-G` when adding supplementary groups.

## Key Steps

1. Inspect your own active UID, primary GID, and supplementary groups with `id`.
2. Create a regular user with a home directory and Bash shell using `sudo useradd -m -s /bin/bash alice`, set a password with `sudo passwd alice`, and confirm the new account's UID and groups with `id alice`.
3. Append a user to an extra group without erasing existing memberships using `sudo usermod -aG docker alice`.
4. Look up account or group entries across local and network sources with `getent passwd alice` and `getent group sudo`.
5. Disable password login for an account without deleting its files via `sudo usermod -L alice` (or `sudo passwd -l alice`), which locks the password field in `/etc/shadow` without blocking SSH keys or other non-password logins.

## Watch Out

Running `sudo usermod -G docker alice` **without `-a` (append)** replaces `alice`'s entire supplementary group list with only `docker`, silently stripping her from `sudo` or `adm`. Even after adding a group properly, an already logged-in user must open a new login session (or start a new shell with `newgrp docker`) for the new membership to take effect.

## Diagrams

![Four connected stages of a local password login using traditional account files: 1. Lookup reads /etc/passwd UID; 2. Verify checks /etc/shadow hash; 3. Groups loads /etc/group GIDs; 4. Session runs with the account's UID, primary GID, and supplementary groups.](./assets/diagrams/users-groups-and-shadow-files-picture-1.svg)

## Connections

- **Interactive lesson:** [Users, groups, and shadow files on Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/users-groups-and-shadow-files/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/users-groups-and-shadow-files.md)
- **Next in unit:** [Permissions, umask, and POSIX ACLs](./permissions-umask-and-acls.md)
- **Builds on:** [Kernel, user space, and FHS](../../linux/architecture-files-and-streams/kernel-userspace-and-fhs.md) — Host identity databases live in /etc under the Filesystem Hierarchy Standard.
- **Comes back in:** [Permissions, umask, and POSIX ACLs](../../linux/users-permissions-and-access/permissions-umask-and-acls.md) — The kernel evaluates permission bits against the calling process's UID and group IDs.
- **Comes back in:** [SUID, SGID, sticky bit, sudo, PAM](../../linux/users-permissions-and-access/special-bits-sudo-and-pam.md) — SUID on /usr/bin/passwd runs with root's effective UID so unprivileged users can update root-owned /etc/shadow.
- **Comes back in:** [Password hashing and sessions](../../backend-development/data-models-auth-and-access/password-hashing-and-sessions.md) — Encoded Argon2id strings parallel Linux /etc/shadow records by separating parameters, salt, and digest.
