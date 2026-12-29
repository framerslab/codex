---
id: 6a223732-63aa-5cf5-8ba7-6824fa01920e
slug: dockerfiles-caching-and-multi-stage
title: Multi-stage Dockerfiles and security
summary: A Dockerfile defines the build recipe for an image; placing lockfile copy and dependency install
  instructions before copying application source lets the builder reuse cached dependency layers when
  lockfiles stay...
extractiveSummary: A Dockerfile defines the build recipe for an image; placing lockfile copy and dependency
  install instructions before copying application source lets the builder reuse cached dependency layers
  when lockfiles stay...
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
  - cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks
  - cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion
  - cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity
  - cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Multi-stage Dockerfiles and security

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Containers and local stacks on [Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A Dockerfile defines the build recipe for an image; placing lockfile copy and dependency install instructions before copying application source lets the builder reuse cached dependency layers when lockfiles stay unchanged and only application source changes, while multi-stage builds omit compilers and package managers from the final image and run the application as a non-root user.

## Core Rule

Pin base image tags or digests, exclude local clutter with .dockerignore, copy lockfiles and install dependencies before app source, copy only runtime artifacts into a minimal final stage, and switch to a non-root USER.

## Key Steps

1. Create a .dockerignore file excluding .git, local build outputs, tests, and secret files like .env.
2. In the builder stage, COPY package lockfiles first and run dependency installation before COPY . . so code-only edits can reuse cached dependency layers when the build cache is warm and dependency inputs are unchanged.
3. Start a clean final stage from a pinned slim or distroless base image and COPY --from=builder only the compiled artifact.
4. Create or select an unprivileged numeric UID (such as USER 65532:65532 or USER 10001) and launch the binary with exec-form ENTRYPOINT or CMD.

## Watch Out

Deleting a secret file in a later RUN rm secret.key layer does NOT remove it from the image: every layer in an OCI image is immutable, so anyone can extract secret.key from the earlier layer tarball. Never copy credentials into an image; pass build-time tokens only through BuildKit secret mounts and inject runtime secrets at startup.

## Diagrams

![Bar chart comparing illustrative container image sizes: Full SDK 890 MB, Slim 240 MB, Multi 42 MB, Distro 18 MB.](./assets/diagrams/dockerfiles-caching-and-multi-stage-picture-1.svg)

## Connections

- **Interactive lesson:** [Multi-stage Dockerfiles and security on Quarry School](https://quarry.school/courses/cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/containers-and-local-stacks/dockerfiles-caching-and-multi-stage.md)
- **Previous in unit:** [Namespaces, cgroups and images](./linux-namespaces-cgroups-and-images.md)
- **Next in unit:** [Compose stacks and health checks](./compose-networks-and-healthchecks.md)
- **Builds on:** [Namespaces, cgroups and images](../../cloud-and-devops/containers-and-local-stacks/linux-namespaces-cgroups-and-images.md) — Ordering Dockerfile instructions to reuse immutable read-only image layers from cache
- **Comes back in:** [Compose stacks and health checks](../../cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks.md) — Building reproducible multi-stage images or pulling pinned digests inside a Compose stack
- **Comes back in:** [CI gates and artifact promotion](../../cloud-and-devops/ci-cd-and-safe-releases/ci-gates-and-artifact-promotion.md) — Building a single minimal multi-stage container artifact once and promoting it by digest
- **Comes back in:** [Immutable servers and parity](../../cloud-and-devops/infrastructure-as-code-and-immutability/immutable-servers-and-env-parity.md) — Rebuilding read-only images from source rather than mutating hosts in place
- **Comes back in:** [IAM, secrets and supply chain](../../cloud-and-devops/security-observability-sre-and-finops/iam-oidc-secrets-and-supply-chain.md) — Keeping secrets out of Dockerfile layers and verifying signed promoted image digests
