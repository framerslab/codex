---
id: 4f63ac8b-55d4-5a4d-9992-9531f54cae68
slug: guardrails-and-nist-ai-rmf
title: Guardrails and NIST AI RMF
summary: '**Guardrails** are deterministic and model-based safety checks placed before input reaches a
  foundation model and before output reaches a user (covering PII redaction, topic scope, toxicity, schema
  compliance, and...'
extractiveSummary: '**Guardrails** are deterministic and model-based safety checks placed before input
  reaches a foundation model and before output reaches a user (covering PII redaction, topic scope, toxicity,
  schema compliance, and...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - safety-operations-and-ux
tags:
- ai-engineering
- computing
- distilled-summary
- quarry-school
- safety-operations-and-ux
relationships:
  prerequisites: &id001
  - ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks
  - ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Guardrails and NIST AI RMF

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Safety, operations, and AI UX on [Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Guardrails** are deterministic and model-based safety checks placed before input reaches a foundation model and before output reaches a user (covering PII redaction, topic scope, toxicity, schema compliance, and policy enforcement). The **NIST AI Risk Management Framework (AI RMF 1.0)** organizes governance around four interacting functions: **Govern** (which applies across the other three), **Map**, **Measure**, and **Manage**.

## Core Rule

Run local deterministic guardrails (PII scrubbing, length caps, schema checks, allowlists) on every call. Add classifier checks where the risk justifies the extra compute. Track risks across NIST Govern, Map, Measure, and Manage.

## Key Steps

1. Document the system's intended scope, forbidden topics, and data-retention rules (NIST Govern and Map) before launch.
2. Put the scrubber and the length and allowlist checks on the server, before the first log line and before the first call to an external provider.
3. On high-risk endpoints, choose between a classifier that finishes before the model starts and one that runs alongside generation and holds the reply until it passes. The second is faster, but an agent may already have run a tool when the check fails, so put the first kind in front of tools with side effects.
4. Run the schema, leak-pattern, and citation checks before any part of a reply is released, and add a classifier there only when the risk warrants it.
5. Maintain a kill switch and fallback response path (NIST Manage) so operators can disable or roll back misbehaving prompts or models without a full redeploy.

## Watch Out

Chaining several LLM-based guardrail calls one after another before and after the main reply adds the wait of each call and can increase false-positive refusals on benign user queries. Measure both latency overhead and false-refusal rate on real benign traffic for every guardrail you add.

## Diagrams

![Four stacked tiles representing the four interacting functions of the NIST AI RMF, with Govern applying across Map, Measure, and Manage: Govern (Policy), Map (Risk scope), Measure (Eval tests), and Manage (Guardrails).](./assets/diagrams/guardrails-and-nist-ai-rmf-picture-1.svg)

## Connections

- **Interactive lesson:** [Guardrails and NIST AI RMF on Quarry School](https://quarry.school/courses/ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/safety-operations-and-ux/guardrails-and-nist-ai-rmf.md)
- **Previous in unit:** [Prompt injection and OWASP risks](./prompt-injection-and-owasp-risks.md)
- **Next in unit:** [Latency, caching, and routing](./latency-caching-and-model-routing.md)
- **Builds on:** [Prompt injection and OWASP risks](../../ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks.md) — Input redaction, runtime policy checks, and output filtering are layered around every model call to address the OWASP LLM risks.
- **Builds on:** [LLM judges and regression CI gates](../../ai-engineering/evaluation-and-adaptation/llm-as-judge-and-ci-gates.md) — A guardrail is tested on valid requests as well as attacks, as a judge is calibrated on both passes and failures.
