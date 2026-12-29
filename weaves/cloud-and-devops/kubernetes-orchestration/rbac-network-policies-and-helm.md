---
id: 7034f300-d265-5f5f-bde8-c8cff9ddc591
slug: rbac-network-policies-and-helm
title: RBAC, network policies and Helm
summary: Production Kubernetes clusters restrict API server permissions with least-privilege RBAC, filter
  Pod-to-Pod traffic with default-deny NetworkPolicies, and package reusable manifests across environments
  with versioned...
extractiveSummary: Production Kubernetes clusters restrict API server permissions with least-privilege
  RBAC, filter Pod-to-Pod traffic with default-deny NetworkPolicies, and package reusable manifests across
  environments with versioned...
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
  - cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling
  - cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing
  - cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# RBAC, network policies and Helm

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Kubernetes orchestration on [Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Production Kubernetes clusters restrict API server permissions with least-privilege RBAC, filter Pod-to-Pod traffic with default-deny NetworkPolicies, and package reusable manifests across environments with versioned Helm charts.

## Core Rule

Give each workload its own namespace-scoped ServiceAccount and least-privilege Role, enforce default-deny NetworkPolicies with explicit allow rules, and render repeatable cluster manifests through versioned Helm charts.

## Key Steps

1. Create one dedicated ServiceAccount per app, disable automountServiceAccountToken when API access is unneeded, and bind only namespace-scoped Roles.
2. Verify permissions with kubectl auth can-i --as=system:serviceaccount:prod:orders-sa get secrets before deploying.
3. Apply a default-deny ingress/egress NetworkPolicy in each namespace (on a CNI that enforces NetworkPolicies), then allow only needed Pod selectors and DNS port 53 to kube-system.
4. Bundle Deployment, Service, RBAC, and NetworkPolicy manifests into a Helm chart, and inspect rendered YAML with helm template or helm diff before helm upgrade --install.

## Watch Out

Applying a NetworkPolicy on a cluster whose CNI network plugin does not enforce NetworkPolicies succeeds silently without error, leaving the applied NetworkPolicy unenforced. Always verify CNI enforcement with a live connectivity test (confirming a blocked Pod times out) when configuring cluster policies.

## Diagrams

![Flowchart illustrating a single binding from ServiceAccount to RoleBinding to Role get pods to Matches? diamond: Yes leads to Allow (illustrative 200) and No leads to Deny (illustrative 403).](./assets/diagrams/rbac-network-policies-and-helm-picture-1.svg)

## Connections

- **Interactive lesson:** [RBAC, network policies and Helm on Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm.md)
- **Previous in unit:** [Storage, StatefulSets and HPA](./storage-statefulsets-and-autoscaling.md)
- **Builds on:** [VPC subnets, CIDR and routing](../../cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md) — Applying firewall isolation rules between Pod tiers analogous to VPC security groups
- **Builds on:** [Control plane, nodes and Pods](../../cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md) — Restricting which Kubernetes API server operations each Pod's ServiceAccount may invoke
- **Comes back in:** [IAM, secrets and supply chain](../../cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain.md) — Applying default-deny least-privilege scopes across both Kubernetes RBAC and cloud IAM
