---
id: a056f261-dbff-5ccf-a202-34d9c90220e9
slug: agree-on-a-message-format
title: Agree on a message format
summary: Two friends pass notes across a room through other people's hands.
extractiveSummary: Two friends pass notes across a room through other people's hands.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/networks/split-a-message-into-numbered-pieces
  - computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Agree on a message format

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Networks on [Quarry School](https://quarry.school/courses/computer-science-foundations/networks/agree-on-a-message-format/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/agree-on-a-message-format.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two friends pass notes across a room through other people's hands. Everyone involved agrees first on how a note is written, so that each person who picks one up knows who it is for.

## Core Rule

A protocol is an agreed set of rules. In this unit's card protocol every data card holds, in order, To, From, Piece (a number of a total) and Data (from 1 to 4 characters); a card that breaks the format is not used.

## Key Steps

1. List the fields the protocol requires, in order.
2. For each data card, check that every field is there.
3. Check that the fields are in the agreed order: To, From, Piece, Data.
4. Check the Piece field: a number from 1 up to the total, written as a number of the total.
5. Check the Data field: at least 1 and no more than 4 characters.

## Watch Out

A card that leaves out the total, `Piece 2` instead of `Piece 2 of 3`, breaks the protocol, and the receiver cannot learn the total from that card. Keep both numbers.

A format that only one side knows is not a protocol. If Ana changes the data length to 5 characters without telling Kai, Kai's checks reject her cards.

## Diagrams

![A table of the four fields of one card. To is Kai, who receives it. From is Ana, who sent it. Piece is 2 of 3, its place in the message. Data is -AT-, the content. The Piece row is marked.](./assets/diagrams/agree-on-a-message-format-picture-1.svg)

## Connections

- **Interactive lesson:** [Agree on a message format on Quarry School](https://quarry.school/courses/computer-science-foundations/networks/agree-on-a-message-format/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/networks/agree-on-a-message-format.md)
- **Next in unit:** [Split a message into numbered pieces](./split-a-message-into-numbered-pieces.md)
- **Comes back in:** [Split a message into numbered pieces](../../computer-science-foundations/networks/split-a-message-into-numbered-pieces.md) — Fitting numbered pieces into the protocol's payload width
- **Comes back in:** [Use acknowledgments in a paper protocol](../../computer-science-foundations/networks/use-acknowledgments-in-a-paper-protocol.md) — Validating the incoming piece before acknowledging it
