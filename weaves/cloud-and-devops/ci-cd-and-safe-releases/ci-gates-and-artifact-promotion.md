---
id: ef9730f0-3b22-5fad-ab4a-cc3d2d497bbb
slug: ci-gates-and-artifact-promotion
title: CI gates and artifact promotion
summary: A deployment pipeline checks changes with automated gates, builds one immutable artifact per
  release candidate on main, and promotes that cryptographic digest from staging to production while injecting...
extractiveSummary: A deployment pipeline checks changes with automated gates, builds one immutable artifact
  per release candidate on main, and promotes that cryptographic digest from staging to production while
  injecting...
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
  - cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys
  - cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding
  - cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# CI gates and artifact promotion

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → CI/CD pipelines and controlled releases on [Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A deployment pipeline checks changes with automated gates, builds one immutable artifact per release candidate on main, and promotes that cryptographic digest from staging to production while injecting environment-specific configuration at runtime via environment variables or a secrets manager.

## Core Rule

Run fast deterministic lint and unit gates on pull requests and main pushes, build one immutable artifact per passing main push, inject environment config at runtime, and promote across environments by content digest rather than mutable tags.

## Key Steps

1. Configure a commit-stage CI workflow triggered on every pull request and main push to run linting, typechecks, and unit tests.
2. Build a single container image once checks pass on main and record its immutable registry digest (image@sha256:...).
3. Deploy that exact digest to staging with staging environment variables and run automated smoke checks against it.
4. Promote the identical digest to production via an approval gate or automated check without re-running docker build.

## Watch Out

Deploying the mutable :latest tag makes rollbacks ambiguous and causes mixed versions whenever an autoscaler launches new instances after another commit pushes :latest. Always deploy pinned content digests (@sha256:...) or immutable commit-SHA tags tied to a recorded digest.

## Diagrams

![Flowchart from Git Commit to CI Gates to Image @sha256, then with Stage cfg to Staging, and on Smoke OK to Production.](./assets/diagrams/ci-gates-and-artifact-promotion-picture-1.svg)

## Connections

- **Interactive lesson:** [CI gates and artifact promotion on Quarry School](https://quarry.school/courses/cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md)
- **Next in unit:** [Rolling, blue-green and canary deploys](./rolling-blue-green-and-canary-deploys.md)
- **Builds on:** [Multi-stage Dockerfiles and security](../../cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md) — Building a single minimal multi-stage container artifact once and promoting it by digest
- **Comes back in:** [Rolling, blue-green and canary deploys](../../cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md) — Rolling back deterministically to the previous immutable artifact digest
- **Comes back in:** [Pipeline tests and capacity limits](../../cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding.md) — Separating fast commit-stage checks from slower post-build smoke and capacity gates
- **Comes back in:** [Declarative IaC and plan-apply](../../cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md) — Running dry-run plan verification as a pull-request CI gate before applying changes
