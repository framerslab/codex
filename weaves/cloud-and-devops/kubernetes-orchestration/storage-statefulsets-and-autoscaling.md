---
id: 7b4cd2e5-ae7d-56f6-aa7f-244509240807
slug: storage-statefulsets-and-autoscaling
title: Storage, StatefulSets and HPA
summary: Kubernetes supports durable and batch workloads alongside stateless APIs through PersistentVolumeClaims
  backed by StorageClasses, StatefulSets for stable network identity and per-replica disks, Jobs and CronJobs
  for...
extractiveSummary: Kubernetes supports durable and batch workloads alongside stateless APIs through PersistentVolumeClaims
  backed by StorageClasses, StatefulSets for stable network identity and per-replica disks, Jobs and CronJobs
  for...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - kubernetes-orchestration
tags:
- cloud-and-devops
- computing
- distilled-summary
- kubernetes-orchestration
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps
  - cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm
  - cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Storage, StatefulSets and HPA

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Kubernetes orchestration on [Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Kubernetes supports durable and batch workloads alongside stateless APIs through PersistentVolumeClaims backed by StorageClasses, StatefulSets for stable network identity and per-replica disks, Jobs and CronJobs for run-to-completion tasks, and HorizontalPodAutoscalers (HPA) that adjust replica counts against CPU or custom metrics.

## Core Rule

Use StatefulSets with volumeClaimTemplates for stateful clustered services, Jobs or CronJobs for finite tasks, and HPAs paired with accurate CPU requests and sane min/max replica limits.

## Key Steps

1. Request durable storage via a PersistentVolumeClaim referencing a cloud StorageClass, and use reclaimPolicy: Retain for irreplaceable data.
2. Choose a StatefulSet (paired with a headless ClusterIP: None Service) when replicas need stable hostnames like db-0 and db-1 plus isolated volumes.
3. Use a Job or CronJob (with backoffLimit and concurrencyPolicy: Forbid) for schema migrations, batch exports, and scheduled cleanups.
4. Declare resources.requests.cpu on every container before attaching an HPA, and set maxReplicas to bound the maximum replica count the HPA can request.

## Watch Out

Creating an HPA for a Deployment whose containers omit resources.requests.cpu (or running without an available metrics-server) leaves the HPA stuck reporting <unknown>/70% and never scaling during a traffic spike. Always define realistic CPU requests and verify metrics-server before enabling resource-based autoscaling.

## Diagrams

![Illustrative line chart showing sample average Pod CPU utilization peaking at 92 percent at minute 15 and falling to 52 percent at minute 25, with a solid horizontal rule at the 70 percent target.](./assets/diagrams/storage-statefulsets-and-autoscaling-picture-1.svg)

## Connections

- **Interactive lesson:** [Storage, StatefulSets and HPA on Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling.md)
- **Previous in unit:** [Deployments, Services and Ingress](./deployments-replicasets-and-services.md)
- **Next in unit:** [RBAC, network policies and Helm](./rbac-network-policies-and-helm.md)
- **Builds on:** [Volumes and stateless containers](../../cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps.md) — Binding durable storage volumes outside disposable containers across Pod restarts
- **Builds on:** [Deployments, Services and Ingress](../../cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services.md) — Contrasting interchangeable Deployment replicas with sticky-identity StatefulSet replicas
- **Comes back in:** [Cloud cost models and FinOps](../../cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops.md) — Pairing right-sized container resource requests with autoscaling to eliminate idle spend
