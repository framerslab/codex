---
id: 868a19a6-5e47-55c0-9d2c-f861d872bfec
slug: share-a-key-or-publish-one
title: Share a key or publish one
summary: A padlock anyone can snap shut, but only its owner can open, lets strangers send the owner a
  locked box.
extractiveSummary: A padlock anyone can snap shut, but only its owner can open, lets strangers send the
  owner a locked box.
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
  - computer-science-foundations/encryption-and-security/break-a-weak-cipher
  - computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash
  - discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Share a key or publish one

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Encryption and security on [Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/share-a-key-or-publish-one/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/share-a-key-or-publish-one.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A padlock anyone can snap shut, but only its owner can open, lets strangers send the owner a locked box.

## Core Rule

In symmetric key encryption one key both encrypts and decrypts, and every side that holds it must keep it secret. In public key encryption the sender encrypts with the receiver's public key and does not need the receiver's private key, which is the only key that decrypts.

## Key Steps

1. Decide who will read the message: that person is the receiver.
2. For public key encryption, encrypt with the receiver's public key.
3. Send the ciphertext; it does not matter who else sees it or the public key.
4. The receiver decrypts with their own private key.

## Watch Out

Bob encrypts with Alice's public key, not his own: a message encrypted with Bob's public key could be decrypted only with Bob's private key, which Alice does not have.

A public key is not a secret to protect, and publishing it is the point; the key that must never be sent or shown is the private key.

## Diagrams

![A table comparing symmetric and public key encryption. Symmetric encryption encrypts and decrypts with one shared key, which both sides keep secret. Public key encryption encrypts with the receiver's public key and decrypts with the receiver's private key, and only the private key is kept secret, by the receiver. The last row, what is kept secret, is marked.](./assets/diagrams/share-a-key-or-publish-one-picture-1.svg)

## Connections

- **Interactive lesson:** [Share a key or publish one on Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/share-a-key-or-publish-one/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/share-a-key-or-publish-one.md)
- **Previous in unit:** [Break a weak cipher](./break-a-weak-cipher.md)
- **Next in unit:** [Store a password as a salted hash](./store-a-password-as-a-salted-hash.md)
- **Builds on:** [Encrypt with a Caesar cipher](../../computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md) — A key that encrypts and decrypts a message
- **Comes back in:** [Euler's totient, Fermat, and RSA](../../discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa.md) — Connecting public-key encryption concepts to the concrete modular arithmetic equations of RSA
