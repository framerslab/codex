---
id: e8c93de9-7677-58df-8857-adfe40fd2dfd
slug: slos-error-budgets-and-postmortems
title: SLOs, error budgets and incidents
summary: Site Reliability Engineering turns reliability into a measurable engineering budget using SLIs
  (measured ratios), SLOs (internal targets), and error budgets (100 percent minus the SLO), paired with
  toil tracking...
extractiveSummary: Site Reliability Engineering turns reliability into a measurable engineering budget
  using SLIs (measured ratios), SLOs (internal targets), and error budgets (100 percent minus the SLO),
  paired with toil tracking...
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
  - cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting
  - cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/security-observability-sre-and-finops/cloud-cost-models-and-finops
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# SLOs, error budgets and incidents

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Security, observability, SRE and FinOps on [Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Site Reliability Engineering turns reliability into a measurable engineering budget using SLIs (measured ratios), SLOs (internal targets), and error budgets (100 percent minus the SLO), paired with toil tracking, structured incident command, blameless postmortems, chaos drills, and regularly tested backups meeting explicit RTO and RPO targets.

## Core Rule

Define user-facing SLIs and realistic SLOs, tie release velocity to remaining error budget, run blameless postmortems that document systemic gaps, and verify backup restores regularly against explicit RTO and RPO targets.

## Key Steps

1. Pick 2 to 3 user-facing SLIs (such as proportion of HTTP requests returning non-5xx at or below 250 ms) and set a realistic 30-day SLO tighter than any customer SLA.
2. Write an explicit error-budget policy agreed by engineering and product stating what pauses when remaining budget hits zero.
3. Assign an incident commander during severe outages to keep mitigation moving and publish clear status updates, then write a blameless postmortem within 48 hours.
4. Schedule automated quarterly backup restore drills and controlled fault-injection (chaos) tests in staging to measure real RTO and RPO.

## Watch Out

Taking automated nightly database snapshots without ever testing a full restore into a clean environment gives false confidence: corrupt dumps, missing KMS encryption keys, or broken migration order are commonly discovered only during a real catastrophe. Treat untested backups as nonexistent and schedule routine restore drills.

## Diagrams

![Bar chart showing 30-day error budgets in minutes: 99% is 432, 99.5% is 216, 99.9% is 43.2, and 99.95% is 21.6.](./assets/diagrams/slos-error-budgets-and-postmortems-picture-1.svg)

## Connections

- **Interactive lesson:** [SLOs, error budgets and incidents on Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/slos-error-budgets-and-postmortems.md)
- **Previous in unit:** [Metrics, logs, traces and alerts](./metrics-logs-traces-and-alerting.md)
- **Next in unit:** [Cloud cost models and FinOps](./cloud-cost-models-and-finops.md)
- **Builds on:** [Metrics, logs, traces and alerts](../../cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting.md) — Converting golden-signal telemetry into user-facing SLIs and burn-rate alerts
- **Builds on:** [Rolling, blue-green and canary deploys](../../cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md) — Using error-budget depletion to pause risky rollouts and tighten release safety
