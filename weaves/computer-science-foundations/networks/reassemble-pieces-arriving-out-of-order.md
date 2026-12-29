---
id: 1963a122-337f-5f35-9551-95a207277721
slug: reassemble-pieces-arriving-out-of-order
title: Reassemble pieces arriving out of order
summary: Printed pages that say Page 2 of 11 can be put back in order however the pile was dropped.
extractiveSummary: Printed pages that say Page 2 of 11 can be put back in order however the pile was dropped.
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
  - computer-science-foundations/networks/split-a-message-into-numbered-pieces
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol
  - computer-science-foundations/networks/explain-a-duplicate-request
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Reassemble pieces arriving out of order

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Networks on [Quarry School](https://quarry.school/courses/computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Printed pages that say Page 2 of 11 can be put back in order however the pile was dropped.

## Core Rule

The receiver places each usable card in the slot of its piece number when that slot is empty, whatever the order of arrival, and reads the data of slots 1 to N in order once all N slots are filled; an empty slot means no usable card for that piece has arrived yet.

## Key Steps

1. Check each arriving card against the protocol. Read the total on the first usable data card and lay out that many empty slots.
2. Put each usable card into the slot of its piece number if that slot is empty; put a card that fails the check aside.
3. After each card, list the slots still empty.
4. When no slot is empty, read the data of the slots from 1 to N.
5. If a slot stays empty, the message is not complete; do not guess its data.

## Watch Out

Joining pieces in the order they arrive gives `NOONMEET-AT-` for the arrivals 3, 1, 2. Place by number.

Reading the message while a slot is empty gives a message with a hole in it. Wait for every slot; the next lesson shows how the sender sends a missing piece again.

## Diagrams

![A table of three cards that arrive out of order. The first to arrive is piece 3 of 3, which fills slot 3. The second is piece 1 of 3, so slots 1 and 3 are filled. The third is piece 2 of 3, and all three slots are filled. The last row is marked.](./assets/diagrams/reassemble-pieces-arriving-out-of-order-picture-1.svg)

## Connections

- **Interactive lesson:** [Reassemble pieces arriving out of order on Quarry School](https://quarry.school/courses/computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order.md)
- **Previous in unit:** [Split a message into numbered pieces](./split-a-message-into-numbered-pieces.md)
- **Next in unit:** [Use acknowledgments in a paper protocol](./use-acknowledgments-in-a-paper-protocol.md)
- **Builds on:** [Split a message into numbered pieces](../../computer-science-foundations/networks/split-a-message-into-numbered-pieces.md) — Using sequence numbers to put the message back together
- **Comes back in:** [Explain a duplicate request](../../computer-science-foundations/networks/explain-a-duplicate-request.md) — Recognizing a retransmission by its already-filled slot
