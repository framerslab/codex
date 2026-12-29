---
id: 4a08ee32-dd18-5c8d-9cdd-1b04e150a408
slug: vpc-subnets-cidr-and-routing
title: VPC subnets, CIDR and routing
summary: A Virtual Private Cloud (VPC) carves an isolated private IP address space using CIDR notation
  into public and private subnets governed by route tables, gateways, and firewall rules.
extractiveSummary: A Virtual Private Cloud (VPC) carves an isolated private IP address space using CIDR
  notation into public and private subnets governed by route tables, gateways, and firewall rules.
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
  - cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls
  - cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply
  - cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# VPC subnets, CIDR and routing

> **Distilled Summary** — Part of [Cloud and DevOps](https://quarry.school/courses/cloud-and-devops/) → Cloud foundations and networking on [Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A Virtual Private Cloud (VPC) carves an isolated private IP address space using CIDR notation into public and private subnets governed by route tables, gateways, and firewall rules. Placing load balancers in public subnets while keeping application servers and databases in private subnets removes direct internet gateway routes and public IP addresses from the backend tiers.

## Core Rule

Use non-overlapping RFC 1918 CIDR blocks, place only edge load balancers and NAT gateways in public subnets, keep application and database tiers in private subnets, and restrict security groups to the minimum required source and port.

## Key Steps

1. Choose a private RFC 1918 CIDR block such as 10.20.0.0/16 that does not overlap other environments you may peer later.
2. Split the VPC into paired public and private /24 subnets across at least two availability zones.
3. Attach a route table with 0.0.0.0/0 pointing to an internet gateway for public subnets, and a separate route table with no internet gateway route (optionally pointing 0.0.0.0/0 to a NAT gateway for outbound IPv4 internet access) for private subnets.
4. Chain stateful security groups so the app security group accepts port 8080 only from the load balancer security group, and the database accepts port 5432 only from the app security group.

## Watch Out

Giving every environment (dev, staging, and production) the exact same 10.0.0.0/16 CIDR block seems convenient on day one, then makes VPC peering or transit routing impossible later because overlapping addresses cannot be routed unambiguously. Allocate distinct non-overlapping CIDR blocks per environment from the start.

## Diagrams

![Flowchart from Internet to IGW to an illustrative Public /24 LB+NAT subnet, forwarding example Port 8080 to a Private /24 App subnet, which connects on example Port 5432 to a separate Private /24 DB subnet.](./assets/diagrams/vpc-subnets-cidr-and-routing-picture-1.svg)

## Connections

- **Interactive lesson:** [VPC subnets, CIDR and routing on Quarry School](https://quarry.school/courses/cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/cloud-and-devops/cloud-foundations-and-networking/vpc-subnets-cidr-and-routing.md)
- **Previous in unit:** [Cloud models, regions and zones](./cloud-service-models-and-regions.md)
- **Next in unit:** [DNS, load balancers and TLS](./dns-load-balancers-and-tls.md)
- **Builds on:** [Cloud models, regions and zones](../../cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md) — Placing regional VPC subnets across distinct availability zones to preserve fault isolation
- **Comes back in:** [DNS, load balancers and TLS](../../cloud-and-devops/cloud-foundations-and-networking/dns-load-balancers-and-tls.md) — Hosting edge load balancers in public subnets while routing over private addresses to private-subnet backends
- **Comes back in:** [Declarative IaC and plan-apply](../../cloud-and-devops/infrastructure-as-code-and-immutability/declarative-iac-and-plan-apply.md) — Encoding VPCs, subnets, route tables, and security groups in declarative infrastructure code
- **Comes back in:** [RBAC, network policies and Helm](../../cloud-and-devops/kubernetes-orchestration/rbac-network-policies-and-helm.md) — Applying firewall isolation rules between Pod tiers analogous to VPC security groups
