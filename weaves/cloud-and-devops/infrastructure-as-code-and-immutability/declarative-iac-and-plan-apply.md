---
id: b9b4029b-2f65-580c-8b5b-9fc511f8e3ee
slug: declarative-iac-and-plan-apply
title: Declarative IaC and plan-apply
summary: Declarative Infrastructure as Code (IaC) expresses the desired end state of cloud resources in
  version-controlled files so tools like Terraform build a dependency graph, generate a change plan before
  invoking cloud...
extractiveSummary: Declarative Infrastructure as Code (IaC) expresses the desired end state of cloud resources
  in version-controlled files so tools like Terraform build a dependency graph, generate a change plan
  before invoking cloud...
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
  - cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing
  - cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift
  - cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Declarative IaC and plan-apply

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Infrastructure as Code and drift on [Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Declarative Infrastructure as Code (IaC) expresses the desired end state of cloud resources in version-controlled files so tools like Terraform build a dependency graph, generate a change plan before invoking cloud mutation APIs, and reconcile live resources toward that configuration.

## Core Rule

Manage cloud infrastructure declaratively in Git, inspect every plan output (especially any destroy or replace line) in peer review, and apply only the reviewed plan artifact.

## Key Steps

1. Define cloud providers with pinned version constraints and declare resources using references (such as aws_vpc.main.id) so the engine infers creation order.
2. Run terraform fmt, terraform init, terraform validate, and terraform plan -out=tfplan in CI on every pull request.
3. Review the plan summary for unexpected destroy (-) or replace (-/+) actions, especially on stateful databases and VPCs.
4. Run terraform apply tfplan on the saved plan file after approval so Terraform applies the reviewed actions and rejects the plan if recorded state became stale.

## Watch Out

Running terraform apply -auto-approve blindly in automation without reviewing or pinning the saved plan file can trigger an unintended -/+ replace on a production database when a parameter forces replacement. Add lifecycle { prevent_destroy = true } on stateful resources so Terraform rejects plans that attempt to destroy them, and require explicit human review on destructive plans.

## Diagrams

![Flowchart from HCL Code to Plan Diff to Review OK? diamond: Yes goes to Apply then Cloud API; dashed Fix returns to HCL Code.](./assets/diagrams/declarative-iac-and-plan-apply-picture-1.svg)

## Connections

- **Interactive lesson:** [Declarative IaC and plan-apply on Quarry School](https://quarry.school/courses/cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md)
- **Next in unit:** [State files, locking and drift](./state-files-locking-and-drift.md)
- **Builds on:** [VPC subnets, CIDR and routing](../../cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md) — Encoding VPCs, subnets, route tables, and security groups in declarative infrastructure code
- **Builds on:** [CI gates and artifact promotion](../../cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md) — Running dry-run plan verification as a pull-request CI gate before applying changes
- **Comes back in:** [State files, locking and drift](../../cloud-and-devops/infrastructure-as-code-and-immutability/state-files-locking-and-drift.md) — Mapping declarative HCL blocks to live cloud resource IDs during plan-apply reconciliation
- **Comes back in:** [Control plane, nodes and Pods](../../cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md) — Declaring desired cluster state in YAML manifests and letting controllers reconcile live objects
