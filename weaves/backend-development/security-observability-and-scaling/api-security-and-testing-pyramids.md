---
id: 019f4aac-7714-5796-9c2d-cc59759fd3c1
slug: api-security-and-testing-pyramids
title: API security and contract tests
summary: 'Defending an API beyond BOLA addresses two other OWASP API Security Top 10 (2023) categories:
  **Broken Object Property Level Authorization (OWASP API3)**, which covers both **mass assignment** on
  input and **excessive...'
extractiveSummary: 'Defending an API beyond BOLA addresses two other OWASP API Security Top 10 (2023)
  categories: **Broken Object Property Level Authorization (OWASP API3)**, which covers both **mass assignment**
  on input and **excessive...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - security-observability-and-scaling
tags:
- backend-development
- computing
- distilled-summary
- quarry-school
- security-observability-and-scaling
relationships:
  prerequisites: &id001
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# API security and contract tests

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Security, observability, and scaling on [Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/api-security-and-testing-pyramids/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Defending an API beyond BOLA addresses two other OWASP API Security Top 10 (2023) categories: **Broken Object Property Level Authorization (OWASP API3)**, which covers both **mass assignment** on input and **excessive data exposure** on output, and **Server-Side Request Forgery (SSRF, OWASP API7)**. Allowlist DTO validation restricts writable properties at the middleware boundary, while server-side ownership checks enforce object authorization during data access. Never spread `req.body` directly into an ORM update (`User.update(req.body)`) and never serialize raw database rows directly to clients without an explicit output allowlist (excluding `password_hash` and internal flags).

## Core Rule

Use explicit input and output DTO allowlists, validate resolved IP addresses against private/loopback/metadata CIDR blocks on every outbound user URL fetch (repeating checks on redirects), and pair real HTTP + database integration tests with OpenAPI contract assertions.

## Key Steps

1. Pick allowed writable fields explicitly (`const { displayName, bio } = validated`) before passing data to `UPDATE`, and project explicit public response fields on every `SELECT`.
2. Centralize every user-supplied URL fetch inside one shared egress-guard helper that rejects non-`https` schemes, pins the validated IP on the outbound socket while preserving TLS SNI and `Host` verification, enforces short connect and read timeouts, and either disables automatic redirects or validates each redirect destination before opening the socket for that hop.
3. Return generic error messages (`Internal server error`) on unexpected `500` responses rather than including stack traces, SQL table names, or framework versions in the HTTP body.
4. Write integration tests covering both happy paths (`200`/`201`) and security negatives (`401` unauth, `403`/`404` cross-tenant BOLA, `422` mass assignment).
5. Validate integration-test HTTP responses against your OpenAPI JSON schemas in CI to detect contract drift on the exercised routes and cases.

## Watch Out

Checking only the hostname string against `"localhost"` or `"127.0.0.1"` fails to stop SSRF because an attacker can register an external domain whose DNS A or AAAA record resolves to `127.0.0.1`, `::1`, or `169.254.169.254`. Always validate the resolved destination IP against private, loopback, and link-local CIDR blocks rather than filtering raw hostname strings.

## Diagrams

![Four stage tiles: 1. Allowlist (Block mass edit), 2. Egress guard (Block SSRF IPs), 3. Integration (Real HTTP + SQL), and 4. OpenAPI test (Check responses).](./assets/diagrams/api-security-and-testing-pyramids-picture-1.svg)

## Connections

- **Interactive lesson:** [API security and contract tests on Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/api-security-and-testing-pyramids/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md)
- **Next in unit:** [Logs, metrics, traces, tail latency](./logs-metrics-traces-and-tail-latency.md)
- **Builds on:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Strict DTO allowlist validation closes mass assignment at the middleware boundary.
- **Builds on:** [RBAC, ABAC, and BOLA defense](../../backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md) — Security integration tests verify cross-tenant BOLA and mass-assignment protections remain enforced.
- **Builds on:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Real-database integration tests exercise parameterized SQL queries, constraints, and migrations directly.
- **Builds on:** [ES modules and testing basics](../../javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md) — Modular automated tests extend from unit assertions to full HTTP integration and contract verification.
