---
id: 357363b0-acb4-5850-b875-cf58f5257e11
slug: break-a-weak-cipher
title: Break a weak cipher
summary: A bicycle lock with one dial of ten digits opens after ten tries at most, so the number of possible
  combinations is what protects it.
extractiveSummary: A bicycle lock with one dial of ten digits opens after ten tries at most, so the number
  of possible combinations is what protects it.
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
  - computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/encryption-and-security/share-a-key-or-publish-one
  - computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-09'
---

# Break a weak cipher

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Encryption and security on [Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/break-a-weak-cipher/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/break-a-weak-cipher.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A bicycle lock with one dial of ten digits opens after ten tries at most, so the number of possible combinations is what protects it.

## Core Rule

Brute force tries every key; frequency analysis matches the commonest ciphertext letters with the commonest letters of the language. A key of n bits has 2 to the power n possible values, and the larger the key size, the longer a brute-force attack takes.

## Key Steps

1. To brute-force a Caesar cipher, decrypt the ciphertext with each key from 1 to 25.
2. Keep the key whose result reads as words of the language.
3. To use frequency analysis, count each letter of the ciphertext.
4. Guess that the commonest letter stands for E, count forward from E to it, going from Z to A if needed, and decrypt with that count as the key.

## Watch Out

Encrypting twice adds no security: a Caesar cipher with key 3 and then key 5 gives the same ciphertext as one with key 8, so an attacker still has only 25 keys to try.

Frequency analysis is a guess, not a proof: in a short message the commonest letter need not be E, so the next guess is T or A, and the right key is the one whose result reads as words.

## Connections

- **Interactive lesson:** [Break a weak cipher on Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/break-a-weak-cipher/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/break-a-weak-cipher.md)
- **Previous in unit:** [Encrypt with a Caesar cipher](./encrypt-with-a-caesar-cipher.md)
- **Next in unit:** [Share a key or publish one](./share-a-key-or-publish-one.md)
- **Builds on:** [Encrypt with a Caesar cipher](../../computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md) — Decrypting a Caesar cipher with a given key
- **Comes back in:** [Store a password as a salted hash](../../computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash.md) — A brute-force attack that tries every candidate
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
