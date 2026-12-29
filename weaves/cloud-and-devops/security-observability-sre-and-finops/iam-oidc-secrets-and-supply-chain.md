---
id: cfc7a36e-0a07-5edd-ac45-76550d8cf6ef
slug: iam-oidc-secrets-and-supply-chain
title: IAM, secrets and supply chain
summary: Cloud security replaces static long-lived API keys with least-privilege IAM policies, short-lived
  OIDC workload identities, centralized secrets managers with rotation, and signed container digests paired
  with Software...
extractiveSummary: Cloud security replaces static long-lived API keys with least-privilege IAM policies,
  short-lived OIDC workload identities, centralized secrets managers with rotation, and signed container
  digests paired with Software...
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
  - cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage
  - cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/security-observability-sre-and-finops/metrics-logs-traces-and-alerting
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# IAM, secrets and supply chain

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Security, observability, SRE and FinOps on [Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Cloud security replaces static long-lived API keys with least-privilege IAM policies, short-lived OIDC workload identities, centralized secrets managers with rotation, and signed container digests paired with Software Bills of Materials (SBOMs) so deployment admission policies can verify artifact provenance before execution.

## Core Rule

Replace static cloud credentials with OIDC workload identity and short-lived roles, scope IAM policies to the required actions and to specific resource ARNs wherever those actions support resource-level permissions, store secrets in an audited secrets manager, and sign images with SBOM attestations.

## Key Steps

1. Scope IAM policies to required actions (such as s3:GetObject) and specific resource ARNs wherever those actions support resource-level permissions (avoiding Action: * on Resource: *), and require MFA for all human logins.
2. Configure OIDC trust policies tying CI deployments to the exact repository and either a branch (such as refs/heads/main) or a protected environment claim, requesting 15-minute STS session lifetimes.
3. Move database passwords and third-party tokens into a managed secrets store with automatic rotation and pre-commit secret scanning on Git repositories.
4. Emit an SBOM and sign the container image digest in CI, then enforce signature verification before deploying to production clusters.

## Watch Out

Writing an OIDC trust condition with a loose wildcard like repo:acme/*:* allows any branch (or even an unreviewed pull request) in any repository of the organization to assume your production deploy role. Always pin the exact repository AND branch or protected environment in the OIDC sub claim.

## Diagrams

![Sequence diagram showing CI Runner requesting scoped JWT from OIDC Issuer, receiving signed JWT, exchanging it at Cloud STS for 15-minute temporary credentials, and reading a rotated secret from Secrets Mgr.](./assets/diagrams/iam-oidc-secrets-and-supply-chain-picture-1.svg)

## Connections

- **Interactive lesson:** [IAM, secrets and supply chain on Quarry School](https://quarry.school/courses/cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain.md)
- **Next in unit:** [Metrics, logs, traces and alerts](./metrics-logs-traces-and-alerting.md)
- **Builds on:** [Multi-stage Dockerfiles and security](../../cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md) — Keeping secrets out of Dockerfile layers and verifying signed promoted image digests
- **Builds on:** [RBAC, network policies and Helm](../../cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm.md) — Applying default-deny least-privilege scopes across both Kubernetes RBAC and cloud IAM
