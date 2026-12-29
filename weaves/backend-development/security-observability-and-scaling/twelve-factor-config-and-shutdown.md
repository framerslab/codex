---
id: 73aa6e43-79bb-5e81-816b-5448088503a6
slug: twelve-factor-config-and-shutdown
title: Config, secrets, graceful shutdown
summary: Following the **Twelve-Factor App** rule, services inject runtime settings and secrets through
  **environment variables** rather than hardcoding credentials in source code.
extractiveSummary: Following the **Twelve-Factor App** rule, services inject runtime settings and secrets
  through **environment variables** rather than hardcoding credentials in source code.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - security-observability-and-scaling
tags:
- backend-development
- computing
- distilled-summary
- quarry-school
- security-observability-and-scaling
relationships:
  prerequisites: &id001
  - backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
  - linux/editors-text-and-shell-scripts/environment-variables-and-profiles
  - linux/processes-services-and-packages/jobs-signals-and-memory-layout
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/security-observability-and-scaling/scaling-replication-and-resilience
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Config, secrets, graceful shutdown

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Security, observability, and scaling on [Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Following the **Twelve-Factor App** rule, services inject runtime settings and secrets through **environment variables** rather than hardcoding credentials in source code. Validate every required variable (`DATABASE_URL`, `JWT_PUBLIC_KEY`, `PORT`) at startup before listening on a socket so a misconfigured deploy exits before accepting traffic instead of failing on the first live user request, and never commit `.env` secrets to Git.

## Core Rule

Validate all environment config at startup, keep processes strictly stateless, separate `/livez` (process alive) from `/readyz` (accepting traffic), and handle `SIGTERM` by flipping readiness to `503`, draining in-flight requests with a bounded timeout, closing pools, and exiting `0` (or force-exiting non-zero if the drain timer expires).

## Key Steps

1. Parse and type-check all environment variables into one immutable `config` object at boot; exit non-zero immediately with a clear variable name (never its value) if required config is missing or invalid.
2. Store uploads, sessions, and caches in shared backing services so adding or replacing replicas keeps shared state accessible across instances.
3. Keep `/livez` strictly in-memory (`200 OK` while the event loop responds) and check startup completion, core backing-store reachability, and shutdown state in `/readyz` (`503` once shutting down).
4. Set an overall shutdown deadline shorter than the orchestrator's `terminationGracePeriodSeconds` (for example, an application-chosen 25 s total shutdown budget inside a 30 s grace period, started when `SIGTERM` arrives) so the readiness deregistration pause, request drain, and pool close fit before `SIGKILL` terminates the process.
5. On `SIGTERM`, start that overall shutdown deadline timer, flip `/readyz` to `503` (pausing briefly within the budget if the load balancer deregisters endpoints asynchronously), call `server.close()` to stop accepting new connections, drain in-flight requests, and close DB/Redis pools before exiting `0`; if the overall deadline expires before drain and cleanup finish, log the stuck requests and force-exit non-zero before `SIGKILL`.

## Watch Out

Checking PostgreSQL inside `/livez` (liveness) turns a shared database outage lasting past the liveness failure threshold into a cascading restart storm: Kubernetes restarts healthy API containers and adds cold connection reconnect pressure to the recovering database. Put dependency checks strictly on `/readyz`, never `/livez`.

## Diagrams

![Flowchart from SIGTERM to Fail /readyz, Stop Accept, Drain In-Flight, Close Pools, and Exit 0.](./assets/diagrams/twelve-factor-config-and-shutdown-picture-1.svg)

## Connections

- **Interactive lesson:** [Config, secrets, graceful shutdown on Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md)
- **Previous in unit:** [Logs, metrics, traces, tail latency](./logs-metrics-traces-and-tail-latency.md)
- **Next in unit:** [Scaling, replication, resilience](./scaling-replication-and-resilience.md)
- **Builds on:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Graceful SIGTERM shutdown drains active queries before closing database connection pools.
- **Builds on:** [Environment, PATH, and shell startup](../../linux/editors-text-and-shell-scripts/environment-variables-and-profiles.md) — Twelve-Factor services inject environment-specific config and secrets strictly through env vars.
- **Builds on:** [Jobs, signals, and process memory](../../linux/processes-services-and-packages/jobs-signals-and-memory-layout.md) — Handling SIGTERM before SIGKILL gives processes a bounded window to drain work cleanly.
- **Comes back in:** [Scaling, replication, resilience](../../backend-development/security-observability-and-scaling/scaling-replication-and-resilience.md) — Stateless processes with readiness probes scale horizontally behind load balancers.
