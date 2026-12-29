---
id: 989a4c28-9fd4-5acb-9598-14c4f2dd8fe6
slug: zero-downtime-database-migrations
title: Staged database schema migrations
summary: Database schema changes cannot swap instantaneously alongside application binaries; delivery
  pipelines store versioned forward-only SQL migrations in source control and split breaking changes into
  expand-and-contract...
extractiveSummary: Database schema changes cannot swap instantaneously alongside application binaries;
  delivery pipelines store versioned forward-only SQL migrations in source control and split breaking
  changes into expand-and-contract...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - ci-cd-and-safe-releases
tags:
- ci-cd-and-safe-releases
- cloud-and-devops
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding
  - cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps
  - cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Staged database schema migrations

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → CI/CD pipelines and controlled releases on [Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Database schema changes cannot swap instantaneously alongside application binaries; delivery pipelines store versioned forward-only SQL migrations in source control and split breaking changes into expand-and-contract steps so old and new application versions can query the same database while coexisting.

## Core Rule

Commit numbered, forward-only migrations in Git, run compatible prerequisite migrations as one-off admin tasks before rollout, keep schema changes compatible across coexisting versions via expand-and-contract, and contract only after all running versions and allowed rollback versions have stopped reading and writing the old column.

## Key Steps

1. Store numbered SQL migration scripts (such as 0042_add_full_name.sql) in version control tracked by a migration history table.
2. Run compatible prerequisite migrations as an explicit one-off pre-deploy admin job (Twelve-Factor admin process) rather than letting starting replicas race on schema locks and delay pod readiness.
3. For renames or type changes, run Expand first (ADD COLUMN nullable, CREATE INDEX CONCURRENTLY) to avoid a full table-rewrite write block.
4. Deploy app code that dual-writes old and new columns, retire all old single-writing instances before starting the throttled backfill, retire old-writer rollback targets before enforcing new-column constraints and switching reads, retire all readers and rollback targets of the old column before stopping writes to it, and run Contract (DROP COLUMN) in a separate final release.

## Watch Out

Writing destructive rollback scripts (DROP TABLE or DROP COLUMN in down.sql) and triggering them automatically when an app deploy fails destroys any customer writes recorded after the migration ran. Keep schema changes additive during rollout so rolling back only reverts application code, and fix schema issues with a new forward migration.

## Diagrams

![Sequential stage tiles illustrating expand-and-contract migration: Expand adds the new column, Dual-write keeps both columns in sync while backfilling the new column from the old column, Switch moves reads to the new column and retires old-column writes, and Contract drops the unused old column.](./assets/diagrams/zero-downtime-database-migrations-picture-1.svg)

## Connections

- **Interactive lesson:** [Staged database schema migrations on Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations.md)
- **Previous in unit:** [Pipeline tests and capacity limits](./pipeline-testing-and-overload-shedding.md)
- **Builds on:** [Volumes and stateless containers](../../cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps.md) — Coordinating stateless app replacement with a shared stateful backing database
- **Builds on:** [Rolling, blue-green and canary deploys](../../cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md) — Maintaining backward schema compatibility while versions N and N+1 coexist during rolling or canary releases
