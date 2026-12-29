---
id: 83fa9752-919e-5fb0-9704-eced821bda57
slug: ssh-keys-tunnels-and-firewalls
title: SSH keys, tunnels, ufw, nftables
summary: Remote Linux administration runs over **SSH** (OpenSSH) using asymmetric **Ed25519 key pairs**,
  host aliases in `~/.ssh/config`, encrypted file transfers (`scp`/`sftp`), **port-forwarding tunnels**
  (`ssh -L`)...
extractiveSummary: Remote Linux administration runs over **SSH** (OpenSSH) using asymmetric **Ed25519
  key pairs**, host aliases in `~/.ssh/config`, encrypted file transfers (`scp`/`sftp`), **port-forwarding
  tunnels** (`ssh -L`)...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - linux
  - networking-ssh-and-hardening
tags:
- computing
- distilled-summary
- linux
- networking-ssh-and-hardening
- quarry-school
relationships:
  prerequisites: &id001
  - linux/networking-ssh-and-hardening/sockets-ports-and-http-triage
  - linux/users-permissions-and-access/permissions-umask-and-acls
  - git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits
  requires: *id001
  references:
  - git-and-command-line
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# SSH keys, tunnels, ufw, nftables

> **Distilled Summary** — Part of [Linux and Systems Administration](https://quarry.school/courses/linux/) → Networking, SSH, and hardening on [Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Remote Linux administration runs over **SSH** (OpenSSH) using asymmetric **Ed25519 key pairs**, host aliases in `~/.ssh/config`, encrypted file transfers (`scp`/`sftp`), **port-forwarding tunnels** (`ssh -L`), `sshd_config` settings, and a default-deny **firewall** (`ufw` or `nftables`).

## Core Rule

Keep an existing SSH session open during access changes: before disabling SSH password authentication, verify key-based login in a **second** terminal and validate `sshd_config` syntax with `sudo sshd -t`; before enabling a default-deny firewall, allow the TCP port actually used by `sshd` (default `22`).

## Key Steps

1. Generate a passphrase-protected Ed25519 key pair with `ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519 -C 'ops@workstation'` and install that public key with `ssh-copy-id -i ~/.ssh/id_ed25519.pub ops@192.0.2.25`.
2. Define host aliases in `~/.ssh/config` (`Host prod`, `HostName`, `User`, `IdentityFile`) and restrict local permissions (`chmod 700 ~/.ssh && chmod 600 ~/.ssh/config`).
3. Transfer files over SSH with `scp report.tar.gz prod:/tmp/` (or interactive `sftp prod`) and open a local tunnel without a remote shell (`-N`) using `ssh -N -L 127.0.0.1:5433:127.0.0.1:5432 prod` (passing `127.0.0.1:` requests an IPv4-only listener).
4. Verify public-key authentication alone in a **second** terminal with `ssh -o PreferredAuthentications=publickey ops@host`, add `PasswordAuthentication no`, `KbdInteractiveAuthentication no`, and `PermitRootLogin no` in `/etc/ssh/sshd_config.d/99-hardening.conf`, validate with `sudo sshd -t`, check the effective values with `sudo sshd -T` (confirming no earlier file overrides your drop-in), reload `sshd`, and verify a new login while keeping your original session open for the firewall step.
5. Configure a default-deny inbound firewall by allowing the active SSH port before setting the default-deny policy or activating it: for `ufw` on default port 22 (whose default base rules already accept loopback and established/related return traffic), run `sudo ufw allow OpenSSH && sudo ufw allow 443/tcp && sudo ufw default deny incoming && sudo ufw enable` (substitute `sudo ufw allow 2222/tcp` for `OpenSSH` if `sshd` listens on custom port `2222`) and verify with `sudo ufw status verbose`. With native `nftables`, define an `inet` table and an `input` base chain with `policy drop` that explicitly allows loopback (`iif lo accept`), established/related return traffic (`ct state established,related accept`), and the active SSH and HTTPS ports (`tcp dport { 22, 443 } accept`, replacing `22` with your custom SSH port such as `2222` if changed), load it with `sudo nft -f /etc/nftables.conf`, and inspect with `sudo nft list ruleset`. After activating either firewall, confirm a new SSH login succeeds before closing your original session.

## Watch Out

Two configuration mistakes frequently cause remote SSH lockouts. Enabling `ufw` without allowing the TCP port used by `sshd` (default `22`), or loading a custom `nftables` `input` base chain with `policy drop` without allowing both the active SSH port and established/related return packets, can drop new SSH connections and interrupt administrative sessions that lack a matching allow rule. Likewise, setting `PasswordAuthentication no` before key login works, or leaving group or other write permissions on `~`, `~/.ssh`, or `~/.ssh/authorized_keys` so `sshd` rejects keys under `StrictModes yes` (corrected with `chmod g-w,o-w ~`, `chmod 700 ~/.ssh`, and `chmod 600 ~/.ssh/authorized_keys`), can leave no working login method once the current session closes.

## Diagrams

![Flowchart of SSH local port forwarding through a host firewall.](./assets/diagrams/ssh-keys-tunnels-and-firewalls-picture-1.svg)

## Connections

- **Interactive lesson:** [SSH keys, tunnels, ufw, nftables on Quarry School](https://quarry.school/courses/linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/linux/networking-ssh-and-hardening/ssh-keys-tunnels-and-firewalls.md)
- **Previous in unit:** [Sockets, ports, ss, and curl triage](./sockets-ports-and-http-triage.md)
- **Builds on:** [Sockets, ports, ss, and curl triage](../../linux/networking-ssh-and-hardening/sockets-ports-and-http-triage.md) — SSH local tunnels connect securely to services bound only to a remote host's 127.0.0.1 loopback.
- **Builds on:** [Permissions, umask, and POSIX ACLs](../../linux/users-permissions-and-access/permissions-umask-and-acls.md) — OpenSSH StrictModes enforces owner-only 700/600 permissions on ~/.ssh and key files.
- **Builds on:** [Configure Git, SSH keys, and commits](../../git-and-command-line/git-snapshots-and-history/git-config-ssh-keys-and-commits.md) — SSH key authentication installs only the .pub file remotely while keeping the private key local.
