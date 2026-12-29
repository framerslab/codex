---
id: 32022ea0-56e7-5534-8111-aa3da52b35e1
slug: explain-a-duplicate-request
title: Explain a duplicate request
summary: A reply can be lost on the way, as a request can.
extractiveSummary: A reply can be lost on the way, as a request can.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - networks
tags:
- computer-science-foundations
- computing
- distilled-summary
- networks
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol
  - computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order
  requires: *id001
  references: []
  seeAlso:
  - cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Explain a duplicate request

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Networks on [Quarry School](https://quarry.school/courses/computer-science-foundations/networks/explain-a-duplicate-request/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/explain-a-duplicate-request.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A reply can be lost on the way, as a request can. When a reply is lost and no other reply reaches the sender before its wait runs out, the sender repeats a message the receiver already has.

## Core Rule

When a lost acknowledgment leaves a piece on the sender's list as its wait runs out, the sender sends it again; if that copy arrives, the receiver gets a duplicate. In the card protocol the receiver recognizes a duplicate because the slot of its number is already filled, keeps the copy it has, and sends the acknowledgment again.

## Key Steps

1. When a card arrives, check it against the protocol; a card that breaks it is put aside without an acknowledgment.
2. For a usable card, look at the slot of its number.
3. If the slot is empty, place the card there and send `ACK n`.
4. If the slot is filled, the card is a duplicate: leave the slot as it is and send `ACK n` again.
5. On the sender's side, cross the piece off at the first `ACK n` and ignore any later one.

## Watch Out

Treating a duplicate as a new piece breaks the message. Appending the second `-AT-` would give `MEET-AT-NOON-AT-`. Place by number, and a filled slot stays as it is.

Ignoring a duplicate without acknowledging it again can leave the sender waiting: if no acknowledgment reaches it, its time runs out again and it keeps resending. Answer every usable copy.

## Diagrams

![A table of piece 2 arriving twice. Piece 2 arrives and fills slot 2 with -AT-, and Kai sends ACK 2. ACK 2 is lost. Ana's time runs out and piece 2 arrives again; slot 2 keeps the -AT- it holds, and Kai sends ACK 2 again. The last row is marked.](./assets/diagrams/explain-a-duplicate-request-picture-1.svg)

## Connections

- **Interactive lesson:** [Explain a duplicate request on Quarry School](https://quarry.school/courses/computer-science-foundations/networks/explain-a-duplicate-request/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/explain-a-duplicate-request.md)
- **Previous in unit:** [Use acknowledgments in a paper protocol](./use-acknowledgments-in-a-paper-protocol.md)
- **Builds on:** [Use acknowledgments in a paper protocol](../../computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol.md) — Following the retry when an acknowledgment does not arrive
- **Builds on:** [Reassemble pieces arriving out of order](../../computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order.md) — Recognizing a retransmission by its already-filled slot
- **Comes back in:** [Cloud models, regions and zones](../../cloud-and-devops/cloud-foundations-and-networking/cloud-service-models-and-regions.md) — Designing idempotent operations that handle retried requests cleanly when a cross-zone reply is lost
