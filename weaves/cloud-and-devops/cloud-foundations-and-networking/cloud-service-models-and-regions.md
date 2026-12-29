---
id: 4d1b4562-86ed-54db-98af-12b3b0d2f977
slug: cloud-service-models-and-regions
title: Cloud models, regions and zones
summary: Cloud platforms offer four main abstraction levels (IaaS, PaaS, serverless, and SaaS) that divide
  operational work between your team and the provider, while regions and availability zones separate physical
  hardware...
extractiveSummary: Cloud platforms offer four main abstraction levels (IaaS, PaaS, serverless, and SaaS)
  that divide operational work between your team and the provider, while regions and availability zones
  separate physical hardware...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - cloud-foundations-and-networking
tags:
- cloud-and-devops
- cloud-foundations-and-networking
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/networks/explain-a-duplicate-request
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing
  - cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images
  - cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Cloud models, regions and zones

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Cloud foundations and networking on [Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Cloud platforms offer four main abstraction levels (IaaS, PaaS, serverless, and SaaS) that divide operational work between your team and the provider, while regions and availability zones separate physical hardware faults so workloads can run across independent facilities rather than sharing one data center.

## Core Rule

Pick the highest managed cloud model that meets your control and latency constraints, document which security duties stay with your team, and spread production tiers across at least two availability zones.

## Key Steps

1. Map each workload requirement (custom kernel modules, steady load versus bursty traffic, and compliance needs) to IaaS, PaaS, serverless, or SaaS.
2. List the security and patching tasks your team retains under the chosen model, including IAM permissions, dependency updates, and data encryption.
3. Select a cloud region close to your primary users that meets data-residency rules and offers at least three availability zones.
4. Deploy at least two stateless compute replicas and a multi-AZ managed database with synchronous replication configured across zones.

## Watch Out

Assuming the provider handles backups or application-layer security under PaaS or SaaS leaves customer-side backups and access controls unconfigured, exposing data to loss or unauthorized access. Under every service model, the customer remains responsible for IAM access policies, encryption settings, and application-level data integrity.

## Diagrams

![Flowchart showing Regional LB routing to AZ-a App A and AZ-b App B, both talking to AZ-a Primary DB which syncs via dashed arrow to AZ-b Standby DB.](./assets/diagrams/cloud-service-models-and-regions-picture-1.svg)

## Connections

- **Interactive lesson:** [Cloud models, regions and zones on Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md)
- **Next in unit:** [VPC subnets, CIDR and routing](./vpc-subnets-cidr-and-routing.md)
- **Builds on:** [Explain a duplicate request](../../computer-science-foundations/networks/explain-a-duplicate-request.md) — Designing idempotent operations that handle retried requests cleanly when a cross-zone reply is lost
- **Comes back in:** [VPC subnets, CIDR and routing](../../cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md) — Placing regional VPC subnets across distinct availability zones to preserve fault isolation
- **Comes back in:** [Namespaces, cgroups and images](../../cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images.md) — Contrasting hypervisor-isolated IaaS virtual machines with kernel-sharing containers
- **Comes back in:** [Cloud cost models and FinOps](../../cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops.md) — Connecting compute models, multi-AZ placement, and network egress directly to cloud billing
