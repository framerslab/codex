---
id: 725bf88e-c35c-540f-8e86-0800049486c7
slug: dns-load-balancers-and-tls
title: DNS, load balancers and TLS
summary: DNS translates human-readable domain names into IP addresses or aliases, load balancers distribute
  connections across healthy backend instances, and TLS encrypts traffic in transit while authenticating
  the server's...
extractiveSummary: DNS translates human-readable domain names into IP addresses or aliases, load balancers
  distribute connections across healthy backend instances, and TLS encrypts traffic in transit while authenticating
  the server's...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - cloud-and-devops
  - cloud-foundations-and-networking
tags:
- cloud-and-devops
- cloud-foundations-and-networking
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks
  - cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys
  - cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# DNS, load balancers and TLS

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Cloud foundations and networking on [Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

DNS translates human-readable domain names into IP addresses or aliases, load balancers distribute connections across healthy backend instances, and TLS encrypts traffic in transit while authenticating the server's identity. Together they provide name-to-address indirection, health-checked traffic routing across backends, and encrypted transport over public networks, with each layer configured and monitored separately.

## Core Rule

Point DNS names at load balancer aliases rather than individual instance IPs, configure readiness health checks with connection draining, and configure TLS 1.3 support with automated issuance and renewal of the load balancer's server certificate.

## Key Steps

1. Choose a Layer 7 load balancer when routing requires HTTP path, hostname, or header inspection, or a Layer 4 load balancer for non-HTTP TCP or UDP transport forwarding.
2. Configure an active health check endpoint such as GET /healthz with explicit thresholds and a deregistration delay window during which the load balancer drains in-flight requests on planned target removal.
3. Attach a managed TLS certificate (such as ACME or cloud certificate manager) to the port 443 HTTPS listener and redirect port 80 to 443.
4. Once the listener, certificate, and healthy backend pool are active, publish an ALIAS or CNAME record pointing your service domain to the load balancer DNS name with a practical TTL such as 60 to 300 seconds.

## Watch Out

Making a load balancer's /healthz endpoint query a downstream database can cause every instance to fail consecutive health checks simultaneously during a database outage, leading the load balancer to mark the entire backend pool unhealthy. Keep load balancer health checks focused on the instance's own ability to handle requests.

## Diagrams

![Sequence diagram showing Client looking up DNS, receiving an A or AAAA load balancer IP with an illustrative 60s TTL, completing a TLS 1.3 handshake with L7 LB, sending HTTPS GET /orders to L7 LB, L7 LB forwarding HTTP /orders to App, App returning 200 OK to L7 LB, and L7 LB returning 200 OK over TLS to Client.](./assets/diagrams/dns-load-balancers-and-tls-picture-1.svg)

## Connections

- **Interactive lesson:** [DNS, load balancers and TLS on Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md)
- **Previous in unit:** [VPC subnets, CIDR and routing](./vpc-subnets-cidr-and-routing.md)
- **Builds on:** [VPC subnets, CIDR and routing](../../cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md) — Hosting edge load balancers in public subnets while routing over private addresses to private-subnet backends
- **Comes back in:** [Compose stacks and health checks](../../cloud-and-devops/containers-and-local-stacks/compose-networks-and-healthchecks.md) — Resolving sibling service hostnames automatically via embedded container DNS
- **Comes back in:** [Rolling, blue-green and canary deploys](../../cloud-and-devops/ci-cd-and-safe-releases/rolling-blue-green-and-canary-deploys.md) — Using Layer 7 load balancers and health checks to shift traffic cleanly across release versions
- **Comes back in:** [Deployments, Services and Ingress](../../cloud-and-devops/kubernetes-orchestration/deployments-replicasets-and-services.md) — Terminating TLS and routing HTTP paths at the edge via Ingress or Gateway API
