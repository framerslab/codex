---
id: ab2bbd31-cfd6-5938-9b85-47cf881cb478
slug: special-bits-sudo-and-pam
title: SUID, SGID, sticky bit, sudo, PAM
summary: Beyond the nine `rwx` bits, Linux provides three **special mode bits** (**SUID** `4000`, **SGID**
  `2000`, and the **sticky bit** `1000`), alongside **sudo** for scoped privilege elevation and **PAM**
  (Pluggable...
extractiveSummary: Beyond the nine `rwx` bits, Linux provides three **special mode bits** (**SUID** `4000`,
  **SGID** `2000`, and the **sticky bit** `1000`), alongside **sudo** for scoped privilege elevation and
  **PAM** (Pluggable...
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
  - linux/users-permissions-and-access/permissions-umask-and-acls
  - linux/users-permissions-and-access/users-groups-and-shadow-files
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# SUID, SGID, sticky bit, sudo, PAM

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Users, permissions, and access on [Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/special-bits-sudo-and-pam/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/special-bits-sudo-and-pam.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Beyond the nine `rwx` bits, Linux provides three **special mode bits** (**SUID** `4000`, **SGID** `2000`, and the **sticky bit** `1000`), alongside **sudo** for scoped privilege elevation and **PAM** (Pluggable Authentication Modules) for modular authentication and authorization stacks. These mechanisms run specific executables under their owner's UID, propagate directory group ownership, restrict deletion in shared directories, and authorize individual commands through `sudo` without distributing the root password.

## Core Rule

Edit sudo rules through `visudo` (or `visudo -f /etc/sudoers.d/name`), which locks the file against concurrent edits and checks syntax before installing changes (prompting on syntax errors unless explicitly overridden), grant the narrowest command path needed, and audit SUID binaries.

## Key Steps

1. Inspect SUID and sticky bits on system paths with `ls -ld /tmp /usr/bin/passwd` (lowercase `s`/`t` means `x` is also set; uppercase `S`/`T` means `x` is missing).
2. Create a shared team folder with SGID group inheritance: `sudo mkdir /srv/team && sudo chgrp devs /srv/team && sudo chmod 2775 /srv/team`.
3. Check which commands your own account is allowed to run via `sudo -l`.
4. Edit a scoped drop-in file with `sudo visudo -f /etc/sudoers.d/deploy` (mode `0440`), leaving `/etc/sudoers` unchanged.
5. Inspect how a service authenticates users by reading its PAM stack in `/etc/pam.d/sudo` or `/etc/pam.d/sshd`.

## Watch Out

Editing `/etc/sudoers` directly with `nano` or `vim` can introduce a syntax error that breaks `sudo` for every administrator, locking you out of root access on a remote server. Keep an already-open root shell when editing `/etc/pam.d/` or `sudoers` (since even a syntactically valid policy mistake can block elevation or logins), and never grant `sudo` access to interactive editors or pagers like `vim` or `less` unless you intend full shell access as the configured target user (such as `root`, since both can spawn shells).

## Diagrams

![A three-column table comparing SUID (4000: File owner eUID on an eligible binary, Ignored on a directory), SGID (2000: File group eGID on an eligible binary, Inherit group on a directory), and Sticky (1000: Ignored on a file, Limit unlink on a directory), highlighting the Sticky row where only the entry owner, the directory owner, or a suitably privileged process may remove or rename an entry, subject to the usual permission checks.](./assets/diagrams/special-bits-sudo-and-pam-picture-1.svg)

## Connections

- **Interactive lesson:** [SUID, SGID, sticky bit, sudo, PAM on Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/special-bits-sudo-and-pam/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/special-bits-sudo-and-pam.md)
- **Previous in unit:** [Permissions, umask, and POSIX ACLs](./permissions-umask-and-acls.md)
- **Builds on:** [Permissions, umask, and POSIX ACLs](../../linux/users-permissions-and-access/permissions-umask-and-acls.md) — SUID, SGID, and sticky bits sit directly above the standard nine rwx mode bits.
- **Builds on:** [Users, groups, and shadow files](../../linux/users-permissions-and-access/users-groups-and-shadow-files.md) — SUID on /usr/bin/passwd runs with root's effective UID so unprivileged users can update root-owned /etc/shadow.
- **Comes back in:** [Terminal editing with vim and nano](../../linux/editors-text-and-shell-scripts/vim-modal-editing-and-nano.md) — Privileged administration tools such as visudo invoke the configured terminal editor.
