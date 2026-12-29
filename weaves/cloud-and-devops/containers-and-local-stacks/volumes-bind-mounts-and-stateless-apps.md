---
id: 1a6376fe-79ba-5dcf-b1f8-66b9a1bedced
slug: volumes-bind-mounts-and-stateless-apps
title: Volumes and stateless containers
summary: 'Containers are designed to be disposable: their writable layer disappears when removed, so persistent
  data belongs in external backing services or runtime-managed named volumes while application processes
  stay...'
extractiveSummary: 'Containers are designed to be disposable: their writable layer disappears when removed,
  so persistent data belongs in external backing services or runtime-managed named volumes while application
  processes stay...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - containers-and-local-stacks
tags:
- cloud-and-devops
- computing
- containers-and-local-stacks
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations
  - cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Volumes and stateless containers

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Containers and local stacks on [Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Containers are designed to be disposable: their writable layer disappears when removed, so persistent data belongs in external backing services or runtime-managed named volumes while application processes stay stateless and store zero user session data on local disk.

## Core Rule

Keep application containers stateless by placing sessions and files in backing services, use named volumes for containerized database persistence, and reserve bind mounts for local development workflows.

## Key Steps

1. Audit your application for any local disk writes (uploads, sessions, SQLite files) and move them to object storage, a cache, or a managed database.
2. Attach a named volume (such as pgdata:/var/lib/postgresql/data) for containerized local databases so docker compose down preserves rows.
3. Use bind mounts (./src:/app/src:ro or rw) only in local development override files, never as the deployment mechanism in production images.
4. Verify disposability by deleting and recreating an app container mid-session and confirming no user state is lost.

## Watch Out

Running docker compose down -v in a staging or shared host wipes every named volume declared in the Compose file, permanently deleting local databases. Use docker compose down without -v when recreating containers, and back up production databases via managed snapshots outside containers.

## Diagrams

![Flowchart with App 1 Stateless and App 2 Stateless both connecting to Redis Sessions and Postgres Container, with Postgres Container writing to Named Volume.](./assets/diagrams/volumes-bind-mounts-and-stateless-apps-picture-1.svg)

## Connections

- **Interactive lesson:** [Volumes and stateless containers on Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps.md)
- **Previous in unit:** [Compose stacks and health checks](./compose-networks-and-healthchecks.md)
- **Builds on:** [Compose stacks and health checks](../../cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks.md) — Declaring persistent named volumes for database services in Compose files
- **Comes back in:** [Staged database schema migrations](../../cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations.md) — Coordinating stateless app replacement with a shared stateful backing database
- **Comes back in:** [Storage, StatefulSets and HPA](../../cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling.md) — Binding durable storage volumes outside disposable containers across Pod restarts
