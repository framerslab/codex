---
id: 7962aada-40e5-54ed-82bb-1787c05a152a
slug: logs-metrics-traces-and-tail-latency
title: Logs, metrics, traces, tail latency
summary: 'Production debugging rests on three complementary telemetry signals: **structured logs** (discrete
  JSON event records), **metrics** (aggregated counters and histograms for dashboards and alerts), and
  **distributed...'
extractiveSummary: 'Production debugging rests on three complementary telemetry signals: **structured
  logs** (discrete JSON event records), **metrics** (aggregated counters and histograms for dashboards
  and alerts), and **distributed...'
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
  - backend-development/security-observability-and-scaling/api-security-and-testing-pyramids
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling
  - linux/processes-services-and-packages/journalctl-cron-and-timers
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/security-observability-and-scaling/twelve-factor-config-and-shutdown
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Logs, metrics, traces, tail latency

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Security, observability, and scaling on [Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Production debugging rests on three complementary telemetry signals: **structured logs** (discrete JSON event records), **metrics** (aggregated counters and histograms for dashboards and alerts), and **distributed traces** (timed parent-child spans linked across services by a W3C `traceparent` header). Writing application logs as an event stream to standard output (formatted as JSON by your chosen logger) hands routing and retention to host collectors such as `systemd` `journald` and centralized log aggregators instead of managing per-app log rotation files.

## Core Rule

Emit single-line JSON logs to `stdout` through one redacting logger carrying `request_id` and `trace_id`; measure RED metrics with low-cardinality labels (`route`, `status_class`); and alert on error rate and p95/p99 latency rather than means.

## Key Steps

1. Configure redaction paths (`req.headers.authorization`, `req.headers.cookie`, `*.password`, `*.token`) inside your shared logger so those fields are masked before emission.
2. Record one canonical completion log per request with `request_id`, `trace_id`, `method`, normalized `route` (`/v1/orders/:id`), `status`, and `duration_ms`.
3. Label Prometheus or OpenTelemetry metrics with low-cardinality dimensions (`route` template, `method`, `status_class`); avoid putting `user_id` or raw URLs in metric labels.
4. Propagate the W3C `traceparent` header on all outbound HTTP and queue calls so distributed spans stitch into one waterfall.
5. Track latency with histogram buckets (combining matching bucket boundaries across pods to estimate fleet-wide p50, p95, and p99) instead of relying on arithmetic averages.

## Watch Out

Adding `user_id` or raw URL paths (`/v1/orders/984123`) as Prometheus metric labels causes unbounded time-series growth (**cardinality explosion**) that can exhaust metrics-server memory and degrade scraping or queries as traffic grows. Likewise, logging entire `req.headers` or `req.body` objects unredacted leaks JWTs, session cookies, and passwords straight into shared log storage.

## Diagrams

![Vega-Lite bar chart of illustrative response latency across p50, p90, p95, and p99 showing a steep increase at the p99 tail.](./assets/diagrams/logs-metrics-traces-and-tail-latency-picture-1.svg)

## Connections

- **Interactive lesson:** [Logs, metrics, traces, tail latency on Quarry School](https://quarry.school/courses/backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/security-observability-and-scaling/logs-metrics-traces-and-tail-latency.md)
- **Previous in unit:** [API security and contract tests](./api-security-and-testing-pyramids.md)
- **Next in unit:** [Config, secrets, graceful shutdown](./twelve-factor-config-and-shutdown.md)
- **Builds on:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Correlation request IDs attached by entry middleware link every log line of a request.
- **Builds on:** [Parameterized SQL and pooling](../../backend-development/databases-transactions-and-caching/parameterized-sql-and-pooling.md) — Query histograms and trace spans isolate connection-pool queuing and slow SQL tail spikes.
- **Builds on:** [Logs with journalctl, cron, timers](../../linux/processes-services-and-packages/journalctl-cron-and-timers.md) — Writing JSON logs to stdout integrates natively with systemd journald and log collectors.
