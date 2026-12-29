---
id: 26d4d370-9daa-55bf-aec2-c2c2369a8047
slug: cloud-cost-models-and-finops
title: Cloud cost models and FinOps
summary: Cloud FinOps treats infrastructure spend as an engineering metric alongside latency and reliability,
  using resource tagging for ownership, right-sizing of compute and storage, mixed on-demand, commitment,
  and spot...
extractiveSummary: Cloud FinOps treats infrastructure spend as an engineering metric alongside latency
  and reliability, using resource tagging for ownership, right-sizing of compute and storage, mixed on-demand,
  commitment, and spot...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - security-observability-sre-and-finops
tags:
- cloud-and-devops
- computing
- distilled-summary
- quarry-school
- security-observability-sre-and-finops
relationships:
  prerequisites: &id001
  - cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems
  - cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions
  - cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Cloud cost models and FinOps

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Security, observability, SRE and FinOps on [Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Cloud FinOps treats infrastructure spend as an engineering metric alongside latency and reliability, using resource tagging for ownership, right-sizing of compute and storage, mixed on-demand, commitment, and spot capacity, egress architecture choices, and budget alerts to track and manage cloud spend.

## Core Rule

Enforce mandatory ownership tags via IaC, right-size compute and storage before buying commitments, place only interruption-tolerant workloads on spot capacity, set storage lifecycle and egress controls, and configure budget and anomaly alerts with timing appropriate to the billing data's reporting delay.

## Key Steps

1. Require cost-allocation tags (service, env, owner) in every IaC module to attribute tagged resource spend to owning teams (tracking shared untagged infrastructure separately).
2. Right-size idle or oversized instances and delete orphaned disks and snapshots before purchasing 1-year savings commitments for steady baseline load.
3. Run interruptible batch jobs and stateless queue consumers on spot capacity with graceful SIGTERM checkpointing, never primary databases.
4. Add S3/object storage lifecycle expiry rules, VPC gateway endpoints to bypass per-GB NAT fees, and budget alerts at 50, 80, and 100 percent of the monthly budget cap.

## Watch Out

Purchasing 3-year reserved instances before right-sizing your fleet locks you into paying for oversized or obsolete instance families for years. Always right-size CPU, memory, and idle non-production schedules first, then cover only the steady 24/7 floor with 1-year flexible savings plans.

## Diagrams

![Bar chart of illustrative sample relative hourly compute cost indexes: On-Dem 100, 1y-Sav 68, 3y-Res 45, Spot 28.](./assets/diagrams/cloud-cost-models-and-finops-picture-1.svg)

## Connections

- **Interactive lesson:** [Cloud cost models and FinOps on Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops.md)
- **Previous in unit:** [SLOs, error budgets and incidents](./slos-error-budgets-and-postmortems.md)
- **Builds on:** [Cloud models, regions and zones](../../cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md) — Connecting compute models, multi-AZ placement, and network egress directly to cloud billing
- **Builds on:** [Storage, StatefulSets and HPA](../../cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling.md) — Pairing right-sized container resource requests with autoscaling to eliminate idle spend
