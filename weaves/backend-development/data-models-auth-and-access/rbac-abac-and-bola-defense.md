---
id: a048dda7-9d5f-5925-980f-1057cc499b48
slug: rbac-abac-and-bola-defense
title: RBAC, ABAC, and BOLA defense
summary: Authentication verifies who the caller is via session cookies or signed JWT claims, whereas **authorization**
  decides whether that principal may perform the requested action on the target object.
extractiveSummary: Authentication verifies who the caller is via session cookies or signed JWT claims,
  whereas **authorization** decides whether that principal may perform the requested action on the target
  object.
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
  - backend-development/data-models-auth-and-access/password-hashing-and-sessions
  - backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce
  - sql/querying-and-filtering-tables/tables-select-and-where-filtering
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
  - backend-development/security-observability-and-scaling/api-security-and-testing-pyramids
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# RBAC, ABAC, and BOLA defense

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Data models, auth, and access control on [Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Authentication verifies who the caller is via session cookies or signed JWT claims, whereas **authorization** decides whether that principal may perform the requested action on the target object. Treating an authenticated token as permission to read any ID in the database creates **Broken Object Level Authorization (BOLA)**, the top critical vulnerability on the OWASP API Security Top 10.

## Core Rule

Enforce default-deny function-level authorization (RBAC/ABAC) for each protected action and object-level authorization whenever an endpoint accesses a protected object: a request may identify the target object, while verified server-side identity and policy determine access.

## Key Steps

1. Require authentication globally by default and mark only explicit public routes (`/healthz`, `/login`) as unauthenticated.
2. Extract `userId`, `tenantId`, and `role` from the verified session or JWT (or explicitly verify that the caller is authorized for a requested tenant) instead of trusting an unverified `user_id` or `tenant_id` sent in the request body or query string.
3. Check function-level permissions (`canReadInvoice(user)`, `canDeleteInvoice(user)`) in centralized policy helpers before performing protected reads or mutations.
4. Enforce object-level authorization on every protected record access (for example, adding `AND tenant_id = $2` or `AND owner_id = $2` in SQL `SELECT`, `UPDATE`, and `DELETE` queries when policy scopes access by tenant or owner).
5. Write automated cross-tenant negative tests verifying that User A receives `403` or `404` when requesting User B's valid resource ID.

## Watch Out

Relying on UUIDs instead of sequential integers does NOT fix BOLA: if a UUID leaks in logs, referrer headers, or shared links, an endpoint without an object-level authorization check still hands over another tenant's private record. Always enforce server-side object authorization regardless of ID format.

## Diagrams

![Flowchart checking Valid AuthN (No gives 401), Action allowed (No gives 403), and Object permitted (No gives 404/403, Yes gives 200 Allowed).](./assets/diagrams/rbac-abac-and-bola-defense-picture-1.svg)

## Connections

- **Interactive lesson:** [RBAC, ABAC, and BOLA defense on Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md)
- **Previous in unit:** [JWT refresh and OAuth 2.0 PKCE](./jwt-refresh-and-oauth2-pkce.md)
- **Builds on:** [Password hashing and sessions](../../backend-development/data-models-auth-and-access/password-hashing-and-sessions.md) — Authorization builds on verified session principals to enforce role and ownership rules.
- **Builds on:** [JWT refresh and OAuth 2.0 PKCE](../../backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce.md) — Verified JWT claims provide the authoritative subject, tenant, and role inputs to policy checks.
- **Builds on:** [SELECT, FROM, and WHERE filtering](../../sql/querying-and-filtering-tables/tables-select-and-where-filtering.md) — Tenant-scoped SQL WHERE predicates close Broken Object Level Authorization at the data layer.
- **Comes back in:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Tenant-scoped data queries combine ownership predicates with parameterized SQL and statement timeouts.
- **Comes back in:** [API security and contract tests](../../backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md) — Security integration tests verify cross-tenant BOLA and mass-assignment protections remain enforced.
