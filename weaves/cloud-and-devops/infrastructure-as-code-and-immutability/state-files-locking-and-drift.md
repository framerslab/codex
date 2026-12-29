---
id: 0d656f3a-fad9-51c0-8688-2185f6abc83d
slug: state-files-locking-and-drift
title: State files, locking and drift
summary: Declarative IaC tools rely on a state file to map logical code blocks to real cloud resource
  IDs; keeping that state in an encrypted, versioned remote backend with locking serializes concurrent
  state writes, while...
extractiveSummary: Declarative IaC tools rely on a state file to map logical code blocks to real cloud
  resource IDs; keeping that state in an encrypted, versioned remote backend with locking serializes concurrent
  state writes, while...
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
  - cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# State files, locking and drift

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Infrastructure as Code and drift on [Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Declarative IaC tools rely on a state file to map logical code blocks to real cloud resource IDs; keeping that state in an encrypted, versioned remote backend with locking serializes concurrent state writes, while scheduled refresh-only checks flag live changes made outside IaC.

## Core Rule

Store IaC state in an encrypted, versioned remote backend with exclusive locking, isolate state files per environment, keep state files out of Git, and run scheduled refresh-only drift checks to flag manual edits so the team can codify or revert them in a separate reviewed step.

## Key Steps

1. Configure an encrypted, versioned remote state backend with native or lock-table locking (enabling bucket versioning on the storage bucket itself) and add *.tfstate* to .gitignore.
2. Split state into separate files by environment (staging vs prod) and layer (network vs app) so each scope manages its own resources and IAM permissions.
3. Restrict cloud console write permissions in production so routine changes flow through reviewed IaC pull requests.
4. Schedule a daily CI drift job running terraform plan -refresh-only -detailed-exitcode (where exit code 2 signals refresh-only changes) to alert the team when live cloud settings diverge from recorded state.

## Watch Out

Clicking into the production cloud console to apply a quick fix during an incident without updating the IaC repository risks having a later pull request overwrite that fix when Terraform reconciles live resources back to Git. After any break-glass console change, run a refresh-only plan and codify the change in Git.

## Diagrams

![Top-down flowchart showing a CI run acquiring a remote state lock, reading remote state, refreshing live cloud attributes, and branching at Run mode?: the Apply path updates resources via the Cloud API, writes a new state version, and releases the lock, while the Refresh-only path reports any drift without writing a new state version and releases the lock.](./assets/diagrams/state-files-locking-and-drift-picture-1.svg)

## Connections

- **Interactive lesson:** [State files, locking and drift on Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift.md)
- **Previous in unit:** [Declarative IaC and plan-apply](./declarative-iac-and-plan-apply.md)
- **Next in unit:** [Immutable servers and parity](./immutable-servers-and-env-parity.md)
- **Builds on:** [Declarative IaC and plan-apply](../../cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md) — Mapping declarative HCL blocks to live cloud resource IDs during plan-apply reconciliation
- **Comes back in:** [Immutable servers and parity](../../cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity.md) — Preventing configuration drift with isolated per-environment IaC state files
