---
id: c3b7e58c-1623-5ee0-83b4-02fb0c1a3372
slug: use-acknowledgments-in-a-paper-protocol
title: Use acknowledgments in a paper protocol
summary: A teacher who gets no answer says a name again.
extractiveSummary: A teacher who gets no answer says a name again.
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
  - computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order
  - computer-science-foundations/networks/agree-on-a-message-format
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/networks/explain-a-duplicate-request
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Use acknowledgments in a paper protocol

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Networks on [Quarry School](https://quarry.school/courses/computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A teacher who gets no answer says a name again. TCP does the same with a packet that got no answer.

## Core Rule

In the card protocol, which carries one message at a time, the receiver sends `ACK n` for each usable piece n, and the sender keeps a list of pieces not yet acknowledged, removes a piece when its acknowledgment arrives, and sends a piece again when its time runs out. The sender knows every piece has arrived when every piece has been sent and its list is empty; the receiver may hold them all sooner.

## Key Steps

1. Write each piece on the sender's list of pieces sent and not yet acknowledged, then send it and start its wait.
2. On the receiver's side, check each card against the protocol, place it in its slot as in the last lesson (a slot already filled keeps its first card, as the next lesson shows), and send `ACK n` for each usable card.
3. For each acknowledgment that reaches the sender, cross its piece off the list.
4. When a piece's wait runs out and the piece is still on the list, send it again and start its wait again.
5. Stop when every piece has been sent and the sender's list is empty.

## Watch Out

Waiting forever for an answer stalls the whole message. Without a timeout, a lost piece is never sent again.

Acknowledging a card before checking it defeats the purpose. An acknowledgment says the piece arrived and is usable; a card that fails the format checks is not acknowledged. The checks cannot catch every change: NOON turned into SOON on the way still passes them.

## Diagrams

![A table of Ana sending three pieces to Kai. Ana sends pieces 1, 2 and 3, and her list of pieces not yet acknowledged holds all three. Piece 2 is lost; ACK 1 and ACK 3 come back, leaving 2 on her list while Kai holds 1 and 3. Her time runs out and she sends piece 2 again. ACK 2 comes back, her list is empty and Kai holds all three. The timeout row is marked.](./assets/diagrams/use-acknowledgments-in-a-paper-protocol-picture-1.svg)

## Connections

- **Interactive lesson:** [Use acknowledgments in a paper protocol on Quarry School](https://quarry.school/courses/computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol.md)
- **Previous in unit:** [Reassemble pieces arriving out of order](./reassemble-pieces-arriving-out-of-order.md)
- **Next in unit:** [Explain a duplicate request](./explain-a-duplicate-request.md)
- **Builds on:** [Agree on a message format](../../computer-science-foundations/networks/agree-on-a-message-format.md) — Validating the incoming piece before acknowledging it
- **Comes back in:** [Explain a duplicate request](../../computer-science-foundations/networks/explain-a-duplicate-request.md) — Following the retry when an acknowledgment does not arrive
