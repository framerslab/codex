---
id: fd3a549a-8937-571b-bd46-c97c0c336193
slug: metrics-logs-traces-and-alerting
title: Metrics, logs, traces and alerts
summary: Observability correlates three telemetry pillars (numeric metrics, structured JSON logs, and
  distributed request traces) around the four golden signals, while symptom-based alerts target user-facing
  error or latency...
extractiveSummary: Observability correlates three telemetry pillars (numeric metrics, structured JSON
  logs, and distributed request traces) around the four golden signals, while symptom-based alerts target
  user-facing error or latency...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - security-observability-sre-and-finops
tags:
- cloud-and-devops
- computing
- distilled-summary
- quarry-school
- security-observability-sre-and-finops
relationships:
  prerequisites: &id001
  - cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain
  - cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Metrics, logs, traces and alerts

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Security, observability, SRE and FinOps on [Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Observability correlates three telemetry pillars (numeric metrics, structured JSON logs, and distributed request traces) around the four golden signals, while symptom-based alerts target user-facing error or latency thresholds rather than noisy host-level causes.

## Core Rule

Emit Prometheus counters, gauges, and histograms for the four golden signals (traffic, errors, saturation, and latency), write structured JSON logs to stdout carrying trace_id, propagate distributed trace context across services, and page strictly on actionable user-facing symptoms.

## Key Steps

1. Instrument every HTTP boundary with metrics for latency (histogram), traffic (counter), errors (counter by status class), and saturation (gauge).
2. Emit structured JSON logs to stdout with level, service, route, status, duration_ms, and trace_id, omitting passwords, tokens, and raw PII.
3. Propagate W3C traceparent headers across HTTP and queue hops via OpenTelemetry so distributed traces connect gateway, API, and DB spans.
4. Audit every paging alert monthly: each page must map to user impact, link to a runbook, and be silenced or turned into a ticket if no immediate human action is needed.

## Watch Out

Adding unbounded high-cardinality labels such as user_id, request_id, or full URL paths with IDs to Prometheus metrics creates millions of separate time series and crashes the monitoring server with out-of-memory errors. Keep metric labels bounded (service, route template, status class) and place high-cardinality IDs in structured logs and trace spans.

## Diagrams

![Bar chart showing illustrative sample latency percentiles (p50 28 ms, p90 65 ms, p95 110 ms, p99 340 ms) with a solid horizontal SLO rule at 250 ms.](./assets/diagrams/metrics-logs-traces-and-alerting-picture-1.svg)

## Connections

- **Interactive lesson:** [Metrics, logs, traces and alerts on Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting.md)
- **Previous in unit:** [IAM, secrets and supply chain](./iam-oidc-secrets-and-supply-chain.md)
- **Next in unit:** [SLOs, error budgets and incidents](./slos-error-budgets-and-postmortems.md)
- **Builds on:** [Pipeline tests and capacity limits](../../cloud-and-devops/ci-cd-and-safe-releases/pipeline-testing-and-overload-shedding.md) — Monitoring saturation and latency golden signals to detect capacity ceilings and load shedding
- **Comes back in:** [SLOs, error budgets and incidents](../../cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems.md) — Converting golden-signal telemetry into user-facing SLIs and burn-rate alerts
