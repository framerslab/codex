---
id: ab49af6d-d831-567f-b469-64f393264650
slug: cluster-architecture-and-pods
title: Control plane, nodes and Pods
summary: A Kubernetes cluster splits into a control plane (API server, etcd, scheduler, and controller
  manager) that maintains desired state and worker nodes (kubelet, container runtime, and kube-proxy)
  that execute Pods, the...
extractiveSummary: A Kubernetes cluster splits into a control plane (API server, etcd, scheduler, and
  controller manager) that maintains desired state and worker nodes (kubelet, container runtime, and kube-proxy)
  that execute Pods, the...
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
  - cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images
  - cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services
  - cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Control plane, nodes and Pods

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Kubernetes orchestration on [Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A Kubernetes cluster splits into a control plane (API server, etcd, scheduler, and controller manager) that maintains desired state and worker nodes (kubelet, container runtime, and kube-proxy) that execute Pods, the atomic scheduling unit pairing containers with ConfigMaps, resource limits, and health probes.

## Core Rule

Treat Pods as disposable units, declare explicit CPU/memory requests and memory limits, separate configuration into ConfigMaps, and configure readiness and liveness probes with distinct purposes.

## Key Steps

1. Trace Pod lifecycle events with kubectl describe pod to separate scheduling failures (scheduler) from startup or probe failures (kubelet).
2. Inject non-secret configuration via ConfigMap environment variables or mounted files so environment-specific settings live outside the container image.
3. Set resources.requests for scheduler placement and resources.limits.memory to configure the container's cgroup memory ceiling.
4. Add a lightweight readinessProbe (such as GET /readyz) to gate traffic and a separate livenessProbe (GET /livez) to restart frozen processes.

## Watch Out

Pointing a livenessProbe at a shared external dependency like a database turns a brief database slow-down into a restart storm: kubelet kills and restarts affected containers across multiple Pods (subject to their restart policy) instead of removing unready Pods from traffic. Keep livenessProbe strictly local to the container process.

## Diagrams

![Flowchart from kubectl to API Server, connecting to etcd State, with Scheduler and Node Kubelet communicating with API Server and Node Kubelet running the Pod.](./assets/diagrams/cluster-architecture-and-pods-picture-1.svg)

## Connections

- **Interactive lesson:** [Control plane, nodes and Pods on Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md)
- **Next in unit:** [Deployments, Services and Ingress](./deployments-replicasets-and-services.md)
- **Builds on:** [Namespaces, cgroups and images](../../cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images.md) — Running container Pods with shared network namespaces and explicit cgroup CPU/memory bounds
- **Builds on:** [Declarative IaC and plan-apply](../../cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md) — Declaring desired cluster state in YAML manifests and letting controllers reconcile live objects
- **Comes back in:** [Deployments, Services and Ingress](../../cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services.md) — Selecting healthy, ready Pods dynamically behind a stable Service virtual IP
- **Comes back in:** [RBAC, network policies and Helm](../../cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm.md) — Restricting which Kubernetes API server operations each Pod's ServiceAccount may invoke
