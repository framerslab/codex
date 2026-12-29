---
id: 3dee13b1-ccd1-535b-8b32-e16ac547c407
slug: permissions-umask-and-acls
title: Permissions, umask, and POSIX ACLs
summary: Linux access control starts with nine **permission bits** (`r`, `w`, `x` for owner, group, and
  others) that behave differently on directories than on regular files, shaped at creation time by **umask**,
  and extendable...
extractiveSummary: Linux access control starts with nine **permission bits** (`r`, `w`, `x` for owner,
  group, and others) that behave differently on directories than on regular files, shaped at creation
  time by **umask**, and extendable...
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
  - linux/users-permissions-and-access/users-groups-and-shadow-files
  - git-and-command-line/the-unix-shell/permissions-environment-and-path
  requires: *id001
  references:
  - git-and-command-line
  seeAlso:
  - linux/users-permissions-and-access/special-bits-sudo-and-pam
  - linux/storage-mounts-and-backups/archiving-compression-and-rsync
  - linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Permissions, umask, and POSIX ACLs

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Users, permissions, and access on [Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/permissions-umask-and-acls/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/permissions-umask-and-acls.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Linux access control starts with nine **permission bits** (`r`, `w`, `x` for owner, group, and others) that behave differently on directories than on regular files, shaped at creation time by **umask**, and extendable per user or group through **POSIX Access Control Lists (ACLs)**. The kernel checks these bits against the calling process's UID and GIDs on every open or traverse.

## Core Rule

Compute new modes under `umask` with bitwise masking (`base & ~umask`, never decimal subtraction) unless a parent default ACL governs creation, give directories `x` to allow traversal, and use `setfacl -m` (or `setfacl -d -m` for inherited rules) when an extra user or group needs access.

## Key Steps

1. Change owner and group together with `sudo chown -R www-data:www-data /var/www/site`.
2. Apply conditional execute bits recursively using capital `X`: `chmod -R u+rwX,go+rX,go-w /srv/docs` (sets `x` only on directories and files that already have an execute bit set).
3. Check your current mask with `umask` (or `umask -S` for symbolic view) and tighten private workspaces with `umask 0077`.
4. Grant a specific user read/execute access via ACL with `setfacl -m u:maya:rx /srv/reports` and verify with `getfacl /srv/reports`.
5. Set default inherited ACLs for future files inside a shared folder with `setfacl -d -m g:ops:rwX /srv/shared`.

## Watch Out

Calculating new file permissions by plain decimal subtraction (subtracting the umask from `666`) breaks on odd umask digits. With `umask 0027`, `0666` has no execute bit to clear in the first place, so bitwise masking `0666 & ~0027` gives `0640`, NOT `639` (and with `umask 0111`, files receive `0666`, not `555`). Always apply bitwise AND-NOT (`base & ~umask`), and never run `chmod -R 644 dir/` because removing `x` from subdirectories locks everyone out of them; use `chmod -R u+rwX,go+rX` instead.

## Diagrams

![A bar chart comparing permission triad weights (Owner, Group, Others) for octal modes 755 (7, 5, 5), 644 (6, 4, 4), and 600 (6, 0, 0).](./assets/diagrams/permissions-umask-and-acls-picture-1.svg)

## Connections

- **Interactive lesson:** [Permissions, umask, and POSIX ACLs on Quarry School](https://quarry.school/courses/linux/users-permissions-and-access/permissions-umask-and-acls/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/users-permissions-and-access/permissions-umask-and-acls.md)
- **Previous in unit:** [Users, groups, and shadow files](./users-groups-and-shadow-files.md)
- **Next in unit:** [SUID, SGID, sticky bit, sudo, PAM](./special-bits-sudo-and-pam.md)
- **Builds on:** [Users, groups, and shadow files](../../linux/users-permissions-and-access/users-groups-and-shadow-files.md) — The kernel evaluates permission bits against the calling process's UID and group IDs.
- **Builds on:** [File permissions, env, and PATH](../../git-and-command-line/the-unix-shell/permissions-environment-and-path.md) — Octal and symbolic rwx modes extend directly to directory traversal, umask, and POSIX ACLs.
- **Comes back in:** [SUID, SGID, sticky bit, sudo, PAM](../../linux/users-permissions-and-access/special-bits-sudo-and-pam.md) — SUID, SGID, and sticky bits sit directly above the standard nine rwx mode bits.
- **Comes back in:** [Archives with tar, gzip, and rsync](../../linux/storage-mounts-and-backups/archiving-compression-and-rsync.md) — tar and rsync archive mode preserve file permissions, symlinks, and modification timestamps.
- **Comes back in:** [SSH keys, tunnels, ufw, nftables](../../linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls.md) — OpenSSH StrictModes enforces owner-only 700/600 permissions on ~/.ssh and key files.
