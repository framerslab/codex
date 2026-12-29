---
id: 4e8fbe5b-9f1c-588a-9964-710c023774d5
slug: password-hashing-and-sessions
title: Password hashing and sessions
summary: Every user password must be stored as a per-user salted hash using a memory-hard algorithm such
  as **Argon2id** or **bcrypt** rather than a fast checksum like SHA-256.
extractiveSummary: Every user password must be stored as a per-user salted hash using a memory-hard algorithm
  such as **Argon2id** or **bcrypt** rather than a fast checksum like SHA-256.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - data-models-auth-and-access
tags:
- backend-development
- computing
- data-models-auth-and-access
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/data-models-auth-and-access/relational-document-and-encoding
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - linux/users-permissions-and-access/users-groups-and-shadow-files
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce
  - backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Password hashing and sessions

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Data models, auth, and access control on [Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/password-hashing-and-sessions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/password-hashing-and-sessions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every user password must be stored as a per-user salted hash using a memory-hard algorithm such as **Argon2id** or **bcrypt** rather than a fast checksum like SHA-256. Fast hashes let an attacker with GPUs test billions of guesses per second if a database backup leaks; Argon2id consumes configured RAM and CPU cycles per guess, and pairing each password with a unique random public salt means identical passwords produce distinct stored digests (Argon2id can also take an optional separate secret key). Like Linux, which separates hashed credentials into restricted `/etc/shadow` records with algorithm and salt parameters, web backends store encoded Argon2id strings rather than plaintext secrets.

## Core Rule

Hash passwords with Argon2id (or bcrypt) using a unique cryptographic salt, rotate the session ID on every login to address session fixation, store sessions server-side with idle and absolute expiration times, and set `HttpOnly; Secure; SameSite=Lax` on session cookies.

## Key Steps

1. Hash every new password with Argon2id (OWASP baseline: >= 19 MiB memory, 2 iterations, 1 thread) and store the encoded string containing algorithm, parameters, salt, and digest.
2. Compare computed password hashes or CSRF tokens with a constant-time equality routine rather than a short-circuiting string comparison.
3. Generate a fresh 256-bit cryptographically random session ID on every login, set idle and absolute expiration timestamps, and delete any pre-login session ID (addressing session fixation).
4. Issue the session cookie with `HttpOnly; Secure; SameSite=Lax; Path=/` and keep sensitive user data in the server-side store rather than inside the cookie.
5. Invalidate all active sessions for a user upon password change or suspected account compromise.

## Watch Out

Using `SHA-256(password)` or unsalted hashes allows offline attackers to test millions of weak passwords quickly via precomputed tables and GPUs. Also beware returning different error messages (`"User not found"` vs `"Wrong password"`) or skipping hash work for unknown emails, which reveals valid user accounts through enumeration and response timing.

## Diagrams

![Four connected stage tiles: 1. Load record (Stored Argon2id), 2. Verify hash (Const-time check), 3. Rotate SID (New random ID), and 4. Set-Cookie (HttpOnly+Secure).](./assets/diagrams/password-hashing-and-sessions-picture-1.svg)

## Connections

- **Interactive lesson:** [Password hashing and sessions on Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/password-hashing-and-sessions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/password-hashing-and-sessions.md)
- **Previous in unit:** [Relational, NoSQL, and encoding](./relational-document-and-encoding.md)
- **Next in unit:** [JWT refresh and OAuth 2.0 PKCE](./jwt-refresh-and-oauth2-pkce.md)
- **Builds on:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Session middleware authenticates opaque cookie IDs before validation and handlers run.
- **Builds on:** [Users, groups, and shadow files](../../linux/users-permissions-and-access/users-groups-and-shadow-files.md) — Encoded Argon2id strings parallel Linux /etc/shadow records by separating parameters, salt, and digest.
- **Comes back in:** [JWT refresh and OAuth 2.0 PKCE](../../backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce.md) — Stateless access JWT revocation tradeoffs motivate short lifetimes paired with server-stored refresh tokens.
- **Comes back in:** [RBAC, ABAC, and BOLA defense](../../backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md) — Authorization builds on verified session principals to enforce role and ownership rules.
