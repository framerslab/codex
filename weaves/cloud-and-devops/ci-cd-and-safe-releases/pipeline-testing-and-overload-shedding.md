---
id: 3ee11e38-0c30-51e5-911a-c32ac0f6d8bf
slug: pipeline-testing-and-overload-shedding
title: Pipeline tests and capacity limits
summary: A deployment testing pyramid runs unit tests on every commit, targeted integration and post-deploy
  smoke checks on promoted builds, and periodic load tests to measure saturation ceilings, paired with
  runtime overload...
extractiveSummary: A deployment testing pyramid runs unit tests on every commit, targeted integration
  and post-deploy smoke checks on promoted builds, and periodic load tests to measure saturation ceilings,
  paired with runtime overload...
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
  - cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys
  - cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations
  - cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Pipeline tests and capacity limits

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → CI/CD pipelines and controlled releases on [Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A deployment testing pyramid runs unit tests on every commit, targeted integration and post-deploy smoke checks on promoted builds, and periodic load tests to measure saturation ceilings, paired with runtime overload shedding to bound queues during traffic spikes.

## Core Rule

Layer fast unit checks on commits, integration and smoke gates on staging deployments, and regular capacity tests against production-like limits, while enforcing bounded queues and fast load shedding at runtime.

## Key Steps

1. Run deterministic unit tests on every commit with a strict time budget (under 5 minutes) to preserve fast developer feedback.
2. Run contract/integration tests against containerized backing services (such as Postgres in Compose) and run read/write smoke probes immediately after staging deploys.
3. Execute automated load and soak tests against staging before major launches to record peak sustainable RPS and the latency knee.
4. Configure explicit request timeouts, connection-pool caps, and HTTP 429/503 load shedding with Retry-After headers so excess traffic is rejected immediately rather than queued in memory during spikes.

## Watch Out

Retrying failed requests immediately in a tight loop without exponential backoff and random jitter turns a minor slowdown into a self-inflicted denial-of-service attack: every timed-out client retries at once, doubling or tripling load on an already struggling backend. Always cap retry attempts and add randomized jitter.

## Diagrams

![Bar chart showing illustrative test counts by tier: Unit 400, Integ 80, Smoke 15, Load 4.](./assets/diagrams/pipeline-testing-and-overload-shedding-picture-1.svg)

## Connections

- **Interactive lesson:** [Pipeline tests and capacity limits on Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding.md)
- **Previous in unit:** [Rolling, blue-green and canary deploys](./rolling-blue-green-and-canary-deploys.md)
- **Next in unit:** [Staged database schema migrations](./zero-downtime-database-migrations.md)
- **Builds on:** [CI gates and artifact promotion](../../cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md) — Separating fast commit-stage checks from slower post-build smoke and capacity gates
- **Comes back in:** [Metrics, logs, traces and alerts](../../cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting.md) — Monitoring saturation and latency golden signals to detect capacity ceilings and load shedding
