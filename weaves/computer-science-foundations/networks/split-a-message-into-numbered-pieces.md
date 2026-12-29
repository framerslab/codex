---
id: 0bc40d67-bb2c-5b7d-9c58-9ec83e58824e
slug: split-a-message-into-numbered-pieces
title: Split a message into numbered pieces
summary: A long freight train blocks a line for a whole day.
extractiveSummary: A long freight train blocks a line for a whole day.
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
  - computer-science-foundations/networks/agree-on-a-message-format
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order
  - computer-networking/network-architecture-and-apps/packet-switching-and-layering
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Split a message into numbered pieces

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Networks on [Quarry School](https://quarry.school/courses/computer-science-foundations/networks/split-a-message-into-numbered-pieces/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/split-a-message-into-numbered-pieces.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A long freight train blocks a line for a whole day. Split into short trains, it shares the line with others, and the short trains can even take different routes.

## Core Rule

To send a message with the card protocol, cut it into pieces of 4 characters from the left, the last piece holding the 1 to 4 characters left over, and number the pieces from 1 to N, where N is the length divided by 4 and rounded up. Every card carries To, From, its number of N and its data.

## Key Steps

1. Count the characters of the message, spaces and punctuation included.
2. Count the full groups of 4 characters, and add one more card if any characters are left over: that is N, the number of pieces.
3. Cut the message into pieces of 4 characters from the left; the last piece takes what is left.
4. Write one card for each piece, with To, From, its number of N and its data.
5. Check that joining the data of cards 1 to N in order gives back the message.

## Watch Out

Leaving spaces and punctuation out of the count can give the wrong number of pieces: `MEET-AT-NOON.` counted without its period has 12 characters and gets 3 cards instead of 4. Every character is part of the message.

Numbering from 0 on some cards and from 1 on others breaks the agreement. The card protocol numbers from 1 to N.

## Diagrams

![A table of the message MEET-AT-NOON split into three pieces of 4 characters. Piece 1 of 3 holds MEET, piece 2 of 3 holds -AT- and piece 3 of 3 holds NOON. The row for piece 2 is marked.](./assets/diagrams/split-a-message-into-numbered-pieces-picture-1.svg)

## Connections

- **Interactive lesson:** [Split a message into numbered pieces on Quarry School](https://quarry.school/courses/computer-science-foundations/networks/split-a-message-into-numbered-pieces/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/split-a-message-into-numbered-pieces.md)
- **Previous in unit:** [Agree on a message format](./agree-on-a-message-format.md)
- **Next in unit:** [Reassemble pieces arriving out of order](./reassemble-pieces-arriving-out-of-order.md)
- **Builds on:** [Agree on a message format](../../computer-science-foundations/networks/agree-on-a-message-format.md) — Fitting numbered pieces into the protocol's payload width
- **Comes back in:** [Reassemble pieces arriving out of order](../../computer-science-foundations/networks/reassemble-pieces-arriving-out-of-order.md) — Using sequence numbers to put the message back together
- **Comes back in:** [Packet switching and protocol layers](../../computer-networking/network-architecture-and-apps/packet-switching-and-layering.md) — Packet switching splits each long message into small numbered packets so bursty users share links dynamically.
