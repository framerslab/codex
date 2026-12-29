---
id: b1de6c0c-8a2b-5ba0-a7d7-22f4830e4176
slug: compose-networks-and-healthchecks
title: Compose stacks and health checks
summary: Docker Compose declares a multi-container application (services, user-defined bridge networks,
  environment configuration, and readiness health checks) in one version-controlled YAML file so developers
  and CI runners...
extractiveSummary: Docker Compose declares a multi-container application (services, user-defined bridge
  networks, environment configuration, and readiness health checks) in one version-controlled YAML file
  so developers and CI runners...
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
  - cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls
  - cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Compose stacks and health checks

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Containers and local stacks on [Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Docker Compose declares a multi-container application (services, user-defined bridge networks, environment configuration, and readiness health checks) in one version-controlled YAML file so developers and CI runners launch the stack from a shared specification.

## Core Rule

Use user-defined Compose networks for service DNS and network segmentation, publish only necessary host ports, and pair depends_on with service_healthy health checks.

## Key Steps

1. Define each container service (proxy, api, db) in compose.yaml with pinned image versions or build contexts.
2. Create separate bridge networks (such as frontend and backend) so only the API attaches to both and the proxy and database do not share a network.
3. Add a real protocol healthcheck (such as pg_isready -h 127.0.0.1 for Postgres TCP readiness or an HTTP probe for an API) with interval, timeout, and retries.
4. Gate dependent services with depends_on condition: service_healthy and handle brief connection retries in application startup code too.

## Watch Out

Using localhost:5432 inside the API container does not reach the Postgres container: each container has its own network namespace, so localhost points to the API container itself rather than Postgres. Address sibling containers by their Compose service name (such as db:5432).

## Diagrams

![Flowchart starting at Proxy :8080 calling API Service over front-net; Postgres :5432 reports healthcheck to a Compose DB Healthy diamond that starts API Service once healthy, and API Service connects to Postgres :5432 over back-net.](./assets/diagrams/compose-networks-and-healthchecks-picture-1.svg)

## Connections

- **Interactive lesson:** [Compose stacks and health checks on Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks.md)
- **Previous in unit:** [Multi-stage Dockerfiles and security](./dockerfiles-caching-and-multi-stage.md)
- **Next in unit:** [Volumes and stateless containers](./volumes-bind-mounts-and-stateless-apps.md)
- **Builds on:** [DNS, load balancers and TLS](../../cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md) — Resolving sibling service hostnames automatically via embedded container DNS
- **Builds on:** [Multi-stage Dockerfiles and security](../../cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md) — Building reproducible multi-stage images or pulling pinned digests inside a Compose stack
- **Comes back in:** [Volumes and stateless containers](../../cloud-and-devops/containers-and-local-stacks/volumes-bind-mounts-and-stateless-apps.md) — Declaring persistent named volumes for database services in Compose files
