---
id: 1a7d3101-8d12-5e09-840a-468e65181abb
slug: deployments-replicasets-and-services
title: Deployments, Services and Ingress
summary: 'Never manage bare Pods in production: a Deployment owns ReplicaSets to reconcile your desired
  replica count and perform controlled rolling updates and rollbacks, while Services give ephemeral Pods
  a stable virtual IP...'
extractiveSummary: 'Never manage bare Pods in production: a Deployment owns ReplicaSets to reconcile your
  desired replica count and perform controlled rolling updates and rollbacks, while Services give ephemeral
  Pods a stable virtual IP...'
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
  - cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls
  - cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Deployments, Services and Ingress

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Kubernetes orchestration on [Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Never manage bare Pods in production: a Deployment owns ReplicaSets to reconcile your desired replica count and perform controlled rolling updates and rollbacks, while Services give ephemeral Pods a stable virtual IP and DNS name and Ingress or Gateway API exposes HTTP routes externally.

## Core Rule

Run stateless workloads via Deployments with RollingUpdate bounds and PodDisruptionBudgets, route internal traffic through ClusterIP Services matched by selectors, and expose HTTP/HTTPS via Ingress or Gateway API.

## Key Steps

1. Wrap your Pod template inside a Deployment with at least 2 replicas, a readinessProbe, and rollingUpdate maxUnavailable: 0 and maxSurge: 1 so rollout scale-down waits for replacement replicas to become available.
2. Create a ClusterIP Service whose selector matches the Deployment's Pod labels and whose targetPort matches containerPort.
3. Configure an Ingress or Gateway API HTTPRoute to bind your domain, TLS secret, and path prefixes to the internal ClusterIP Service.
4. Verify rollout health with kubectl rollout status and practice kubectl rollout undo before shipping production traffic.

## Watch Out

Creating a separate type: LoadBalancer Service for every HTTP microservice provisions a separate cloud load balancer and public IP for each service. Keep HTTP Services as ClusterIP and route domains and paths through one shared Ingress or Gateway API controller.

## Diagrams

![Flowchart from Gateway / Ingress to Service ClusterIP, sending traffic to Pod v2 Ready replicas while Deployment manages ReplicaSet and ReplicaSet manages both Pods.](./assets/diagrams/deployments-replicasets-and-services-picture-1.svg)

## Connections

- **Interactive lesson:** [Deployments, Services and Ingress on Quarry School](https://quarry.school/courses/cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services.md)
- **Previous in unit:** [Control plane, nodes and Pods](./cluster-architecture-and-pods.md)
- **Next in unit:** [Storage, StatefulSets and HPA](./storage-statefulsets-and-autoscaling.md)
- **Builds on:** [DNS, load balancers and TLS](../../cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md) — Terminating TLS and routing HTTP paths at the edge via Ingress or Gateway API
- **Builds on:** [Control plane, nodes and Pods](../../cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md) — Selecting healthy, ready Pods dynamically behind a stable Service virtual IP
- **Comes back in:** [Storage, StatefulSets and HPA](../../cloud-and-devops/kubernetes-orchestration/storage-statefulsets-and-autoscaling.md) — Contrasting interchangeable Deployment replicas with sticky-identity StatefulSet replicas
