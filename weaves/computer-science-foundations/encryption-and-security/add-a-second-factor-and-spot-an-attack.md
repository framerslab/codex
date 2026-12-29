---
id: d1369fe2-8225-5f07-b5b2-2512fe5b18d0
slug: add-a-second-factor-and-spot-an-attack
title: Add a second factor and spot an attack
summary: A bank machine asks for the card in your hand and the number in your head, so a stolen card alone
  is not enough.
extractiveSummary: A bank machine asks for the card in your hand and the number in your head, so a stolen
  card alone is not enough.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - encryption-and-security
tags:
- computer-science-foundations
- computing
- distilled-summary
- encryption-and-security
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Add a second factor and spot an attack

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Encryption and security on [Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A bank machine asks for the card in your hand and the number in your head, so a stolen card alone is not enough.

## Core Rule

Multi-factor authentication needs evidence of at least two different kinds among something you know, have or are. Phishing tricks a person into giving away information or installing malware, and malware is software meant to harm a system or gain access without the user's knowledge.

## Key Steps

1. Sort each piece of evidence a sign-in asks for into know, have or are.
2. Count the different kinds: two or more kinds make multi-factor authentication.
3. Before typing a password after following a link, check that the page is the real site's, or go to the site yourself.
4. Open an attachment or a link in an unexpected message only after checking who really sent it.

## Watch Out

Two pieces of evidence of the same kind are still one factor: a password and a PIN are both something you know, so someone who learned both gets in.

Multi-factor authentication can still be got round: phishing is one of the ways attackers bypass it, for example by relaying what a person types on a fake page to the real site.

## Diagrams

![A table of the three kinds of authentication factor with an example of each. Something you know: a PIN. Something you have: a bank card. Something you are: a fingerprint. The second row is marked.](./assets/diagrams/add-a-second-factor-and-spot-an-attack-picture-1.svg)

## Connections

- **Interactive lesson:** [Add a second factor and spot an attack on Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack.md)
- **Previous in unit:** [Store a password as a salted hash](./store-a-password-as-a-salted-hash.md)
- **Builds on:** [Store a password as a salted hash](../../computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash.md) — Attackers finding passwords from a leaked database or by guessing common ones
