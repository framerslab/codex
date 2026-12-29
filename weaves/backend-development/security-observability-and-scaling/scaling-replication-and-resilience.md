---
id: 4aee2602-e2ea-5555-9c84-a403df72e098
slug: scaling-replication-and-resilience
title: Scaling, replication, resilience
summary: When one server approaches CPU or memory saturation, **horizontal scaling** adds identical stateless
  instances behind a load balancer rather than buying ever-larger single machines forever.
extractiveSummary: When one server approaches CPU or memory saturation, **horizontal scaling** adds identical
  stateless instances behind a load balancer rather than buying ever-larger single machines forever.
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
  - backend-development/databases-transactions-and-caching/transactions-isolation-migrations
  - backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown
  - linux/networking-ssh-and-hardening/interfaces-routing-and-dns
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Scaling, replication, resilience

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Security, observability, and scaling on [Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/scaling-replication-and-resilience/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/scaling-replication-and-resilience.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When one server approaches CPU or memory saturation, **horizontal scaling** adds identical stateless instances behind a load balancer rather than buying ever-larger single machines forever. Layer-7 load balancers route incoming traffic across stateless API replicas using DNS, health checks, and least-connections balancing. Stateless processes with graceful shutdown probes scale horizontally behind load balancers while **circuit breakers** and strict **timeouts** bound calls to unhealthy dependencies.

## Core Rule

Match scaling steps to the measured bottleneck (often exhausting query fixes, caching, and read replicas before sharding); preserve read-your-writes consistency over async replicas; choose a shard key and partitioning strategy that distribute data and actual read and write traffic evenly (high cardinality alone cannot prevent hot spots); and enforce bounded timeouts on outbound calls plus bulkheads and circuit breakers where dependency failures can cascade.

## Key Steps

1. Match scaling levers to the actual bottleneck, typically trying simpler steps before sharding: fix N+1 queries and add indexes, add HTTP or Redis caching, add read replicas, and shard when a single leader saturates writes or storage.
2. Track each write's replication position (such as a PostgreSQL WAL LSN token) so a follower serves the writer's subsequent read only after applying that position, or route the writer's own modified resources to the leader while keeping other users' reads on followers.
3. Choose a shard key and partitioning strategy (such as hash partitioning on `tenant_id` or `user_id`) that distribute data and actual read/write traffic evenly; high cardinality alone does not prevent hot spots when access skews toward one tenant or timestamp range.
4. Set explicit timeouts on every outbound call and compute total retry budgets so retries stay within the caller's deadline.
5. Where an external dependency can stall or cascade failures, trip a circuit breaker to `Open` after repeated failures, return a fast fallback or `503`, and send limited trial traffic in `Half-Open` after a cooldown.

## Watch Out

Range-sharding by a monotonically increasing timestamp (`created_at` or `auto_increment` ID) directs new inserts to the newest single shard, negating horizontal write scaling (**write hot-spotting**). Similarly, configuring unbounded automatic retries across every microservice layer multiplies traffic exponentially during a brownout (**retry storm**) and keeps the system down long after the root cause clears.

## Diagrams

![Flowchart showing Load Balancer routing to identical API Node 1 and API Node 2; both nodes route writes to Leader DB, eligible reads to asynchronously replicated Follower DB, and external Partner API calls through Timeout and Circuit Breaker.](./assets/diagrams/scaling-replication-and-resilience-picture-1.svg)

## Connections

- **Interactive lesson:** [Scaling, replication, resilience on Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/scaling-replication-and-resilience/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/scaling-replication-and-resilience.md)
- **Previous in unit:** [Config, secrets, graceful shutdown](./twelve-factor-config-and-shutdown.md)
- **Builds on:** [Transactions, locks, migrations](../../backend-development/databases-transactions-and-caching/transactions-isolation-migrations.md) — Read-your-writes handling addresses stale reads caused by asynchronous replication lag after writes commit on the leader.
- **Builds on:** [Config, secrets, graceful shutdown](../../backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown.md) — Stateless processes with readiness probes scale horizontally behind load balancers.
- **Builds on:** [Interfaces, routing, and DNS tools](../../linux/networking-ssh-and-hardening/interfaces-routing-and-dns.md) — Load balancers use DNS, routing, and health checks to distribute traffic across stateless nodes.
