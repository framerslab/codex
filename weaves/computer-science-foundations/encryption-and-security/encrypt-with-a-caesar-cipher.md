---
id: e24bb917-ef53-5591-bc44-e84ebd0f5139
slug: encrypt-with-a-caesar-cipher
title: Encrypt with a Caesar cipher
summary: A note passed across a classroom can be read by everyone it passes, unless it is written in a
  code only the reader knows.
extractiveSummary: A note passed across a classroom can be read by everyone it passes, unless it is written
  in a code only the reader knows.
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
  - computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/encryption-and-security/break-a-weak-cipher
  - computer-science-foundations/encryption-and-security/share-a-key-or-publish-one
  - computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Encrypt with a Caesar cipher

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Encryption and security on [Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A note passed across a classroom can be read by everyone it passes, unless it is written in a code only the reader knows.

## Core Rule

With key k, a Caesar cipher encrypts each letter as the letter k places later in the alphabet, going from Z back to A, and decrypts each letter as the letter k places earlier.

## Key Steps

1. Write the plaintext in capital letters and leave spaces as they are.
2. For each letter, count forward through the alphabet as many places as the key, going from Z to A.
3. Write down the letter where the count stops.
4. To decrypt, count back the same number of places from each ciphertext letter, going from A back to Z.

## Watch Out

Decrypting counts back, not forward: with key 3, the ciphertext letter D decrypts to A, while counting 3 on would give G.

A key of 26 counts all the way round the alphabet and leaves every letter as it was, so it hides nothing. Key 13 is its own reverse: counting 13 on twice is 26, so the same step encrypts and decrypts, as ROT13 does.

## Diagrams

![A table of four plaintext letters and their ciphertext letters with key 3. C becomes F, A becomes D, T becomes W, and Y becomes B, because counting 3 on from Y runs past Z and goes back to A. The fourth row is marked.](./assets/diagrams/encrypt-with-a-caesar-cipher-picture-1.svg)

## Connections

- **Interactive lesson:** [Encrypt with a Caesar cipher on Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md)
- **Next in unit:** [Break a weak cipher](./break-a-weak-cipher.md)
- **Builds on:** [Write an unambiguous instruction](../../computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction.md) — A step that states what to do at its edge case, so it has one reading
- **Comes back in:** [Break a weak cipher](../../computer-science-foundations/encryption-and-security/break-a-weak-cipher.md) — Decrypting a Caesar cipher with a given key
- **Comes back in:** [Share a key or publish one](../../computer-science-foundations/encryption-and-security/share-a-key-or-publish-one.md) — A key that encrypts and decrypts a message
- **Comes back in:** [Store a password as a salted hash](../../computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash.md) — Encryption with a key that decryption reverses
