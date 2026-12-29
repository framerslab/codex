---
id: b537b6ce-837f-5fd2-a864-35c70a273c14
slug: linux-namespaces-cgroups-and-images
title: Namespaces, cgroups and images
summary: A Linux container is an ordinary host process isolated by kernel namespaces, bounded in CPU,
  memory, and I/O by cgroups, and backed by stacked read-only image layers with a thin writable top layer.
extractiveSummary: A Linux container is an ordinary host process isolated by kernel namespaces, bounded
  in CPU, memory, and I/O by cgroups, and backed by stacked read-only image layers with a thin writable
  top layer.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - containers-and-local-stacks
tags:
- cloud-and-devops
- computing
- containers-and-local-stacks
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage
  - cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Namespaces, cgroups and images

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Containers and local stacks on [Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A Linux container is an ordinary host process isolated by kernel namespaces, bounded in CPU, memory, and I/O by cgroups, and backed by stacked read-only image layers with a thin writable top layer. Because containers skip booting a separate guest operating system, container startup avoids guest OS boot time, though actual startup speed and density depend on the workload and runtime.

## Core Rule

Run one primary foreground process per container, set explicit CPU and memory cgroup limits, and rely on shared read-only image layers for reproducible runtime environments.

## Key Steps

1. Split auxiliary concerns such as a web server, background worker, and database into separate containers rather than bundling them into one image.
2. Configure explicit memory and CPU limits (such as --memory=256m --cpus=0.5) on the container launch command before starting the container so cgroups cap its memory and CPU share.
3. Launch the container with its main process in the foreground as PID 1 using exec form (["node", "server.js"]) so SIGTERM reaches the app directly.
4. After starting the container, inspect its namespace view (such as PIDs via docker exec ps) and live usage (via docker stats) so you verify what is isolated from the host.

## Watch Out

Using shell form CMD node server.js instead of exec form CMD ["node", "server.js"] wraps the app inside /bin/sh as PID 1. When the orchestrator sends SIGTERM during a rolling deploy, /bin/sh often fails to forward the signal, delaying shutdown until a hard SIGKILL drops active user requests.

## Diagrams

![Flowchart from Host Linux Kernel to Namespaces + Cgroups, branching to Container A RW and Container B RW, both pointing down to Shared RO Image.](./assets/diagrams/linux-namespaces-cgroups-and-images-picture-1.svg)

## Connections

- **Interactive lesson:** [Namespaces, cgroups and images on Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images.md)
- **Next in unit:** [Multi-stage Dockerfiles and security](./dockerfiles-caching-and-multi-stage.md)
- **Builds on:** [Cloud models, regions and zones](../../cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md) — Contrasting hypervisor-isolated IaaS virtual machines with kernel-sharing containers
- **Comes back in:** [Multi-stage Dockerfiles and security](../../cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md) — Ordering Dockerfile instructions to reuse immutable read-only image layers from cache
- **Comes back in:** [Control plane, nodes and Pods](../../cloud-and-devops/kubernetes-orchestration/cluster-architecture-and-pods.md) — Running container Pods with shared network namespaces and explicit cgroup CPU/memory bounds
