---
id: f3100155-52ee-5a37-bf02-131abe1930b6
slug: immutable-servers-and-env-parity
title: Immutable servers and parity
summary: Immutable infrastructure replaces servers and container images with fresh, versioned builds rather
  than patching running hosts over SSH, while reusable IaC modules let dev, staging, and production share
  the same...
extractiveSummary: Immutable infrastructure replaces servers and container images with fresh, versioned
  builds rather than patching running hosts over SSH, while reusable IaC modules let dev, staging, and
  production share the same...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - infrastructure-as-code-and-immutability
tags:
- cloud-and-devops
- computing
- distilled-summary
- infrastructure-as-code-and-immutability
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage
  - cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Immutable servers and parity

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Infrastructure as Code and drift on [Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Immutable infrastructure replaces servers and container images with fresh, versioned builds rather than patching running hosts over SSH, while reusable IaC modules let dev, staging, and production share the same topology and backing-service engines.

## Core Rule

Avoid patching production servers in place over SSH; bake versioned immutable images from code, instantiate dev, staging, and production from the same pinned IaC modules, and keep environment-specific differences (such as scale, network settings, credentials, and endpoints) explicit.

## Key Steps

1. Disable routine SSH access on production compute instances and emit logs and metrics externally so operators debug without logging into hosts.
2. Package OS patches and app binaries into versioned container images or golden VM images built automatically by CI.
3. Extract shared cloud patterns (VPC, container service, managed Postgres) into versioned IaC modules shared by staging and production.
4. Keep pinned module versions and database engines consistent between staging and prod while passing environment-specific variables (such as environment name, replicas, instance class, credentials, and endpoints) explicitly.

## Watch Out

Trying to trim staging costs by swapping the database engine (such as running SQLite locally and PostgreSQL in production) or turning off TLS and IAM checks in staging defeats the purpose of staging. Reduce staging footprint by shrinking replica counts and instance sizes while preserving the same engines, network tiers, and security rules.

## Diagrams

![Table comparing Mutable host and Immutable image across Patching, Rollback, In-place drift, and Env parity (using Shared modules).](./assets/diagrams/immutable-servers-and-env-parity-picture-1.svg)

## Connections

- **Interactive lesson:** [Immutable servers and parity on Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity.md)
- **Previous in unit:** [State files, locking and drift](./state-files-locking-and-drift.md)
- **Builds on:** [Multi-stage Dockerfiles and security](../../cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md) — Rebuilding read-only images from source rather than mutating hosts in place
- **Builds on:** [State files, locking and drift](../../cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift.md) — Preventing configuration drift with isolated per-environment IaC state files
