---
id: df75ca85-f98a-5d22-90be-955922718dd7
slug: rolling-blue-green-and-canary-deploys
title: Rolling, blue-green and canary deploys
summary: Deployment strategies (rolling updates, blue-green cutovers, and progressive canary rollouts)
  shift live traffic from an older version to a newer version during a release, while feature flags decouple
  code deployment...
extractiveSummary: Deployment strategies (rolling updates, blue-green cutovers, and progressive canary
  rollouts) shift live traffic from an older version to a newer version during a release, while feature
  flags decouple code deployment...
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
  - cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls
  - cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding
  - cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations
  - cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Rolling, blue-green and canary deploys

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → CI/CD pipelines and controlled releases on [Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Deployment strategies (rolling updates, blue-green cutovers, and progressive canary rollouts) shift live traffic from an older version to a newer version during a release, while feature flags decouple code deployment from user-visible release and automated rollback rules revert traffic when error or latency limits are breached.

## Core Rule

Choose rolling updates when spare compute capacity is tight, blue-green when both versions can run in separate environments but must take turns serving live traffic, or canary with metric abort gates when you want staged request exposure on high-traffic services.

## Key Steps

1. Confirm graceful shutdown (drain in-flight connections on SIGTERM) and readiness probes before enabling live version swaps.
2. Match the rollout strategy to cost and risk: rolling for routine stateless updates, blue-green when both versions can run in separate environments but must take turns serving live traffic, or canary for gradual live validation.
3. Define quantitative abort thresholds (such as 5xx error rate over 1 percent or p99 latency rising over 2x baseline) that trigger automatic rollback.
4. Wrap high-risk product behavior in a runtime feature flag so engineers can disable a code path via configuration without waiting for a new deploy.

## Watch Out

Leaving stale feature flags in the codebase forever multiplies untestable code combinations and eventually causes incidents when an old flag is flipped by mistake. Give every release flag an owner and delete it in a cleanup PR once rollout reaches 100 percent.

## Diagrams

![Illustrative step chart showing v1 stepping from 100 to 0 percent and v2 stepping from 0 to 100 percent across minutes 0, 10, 20, 30, and 40.](./assets/diagrams/rolling-blue-green-and-canary-deploys-picture-1.svg)

## Connections

- **Interactive lesson:** [Rolling, blue-green and canary deploys on Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md)
- **Previous in unit:** [CI gates and artifact promotion](./ci-gates-and-artifact-promotion.md)
- **Next in unit:** [Pipeline tests and capacity limits](./pipeline-testing-and-overload-shedding.md)
- **Builds on:** [DNS, load balancers and TLS](../../cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md) — Using Layer 7 load balancers and health checks to shift traffic cleanly across release versions
- **Builds on:** [CI gates and artifact promotion](../../cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md) — Rolling back deterministically to the previous immutable artifact digest
- **Comes back in:** [Staged database schema migrations](../../cloud-and-devops/ci-cd-and-safe-releases/zero-downtime-database-migrations.md) — Maintaining backward schema compatibility while versions N and N+1 coexist during rolling or canary releases
- **Comes back in:** [SLOs, error budgets and incidents](../../cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems.md) — Using error-budget depletion to pause risky rollouts and tighten release safety
