---
id: 90992209-3133-59d4-b3a4-e7be804b279f
slug: store-a-password-as-a-salted-hash
title: Store a password as a salted hash
summary: A cloakroom ticket proves a coat is yours without the attendant writing down anything about you.
extractiveSummary: A cloakroom ticket proves a coat is yours without the attendant writing down anything
  about you.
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
  - computer-science-foundations/encryption-and-security/share-a-key-or-publish-one
  - computer-science-foundations/encryption-and-security/break-a-weak-cipher
  - computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Store a password as a salted hash

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Encryption and security on [Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cloakroom ticket proves a coat is yours without the attendant writing down anything about you.

## Core Rule

At sign-up a site picks a random salt and stores the salt with the hash of the password and salt together; at sign-in it hashes the typed password with the same salt and lets the person in only if the hashes match.

## Key Steps

1. At sign-up, pick a long random salt for the account.
2. Add the salt to the password, hash the result, and store the salt and the hash.
3. At sign-in, add the stored salt to the typed password and hash it.
4. Let the person in only when the new hash equals the stored one.

## Watch Out

A hash is not encryption with a key: there is no key that turns a hash back into the password, and the site checks a sign-in by hashing again, not by decrypting.

A password made by changing a common word, such as P@$$w0rd, follows the usual rules for length and mixed characters but is still guessed quickly, because attackers try such changes of dictionary words.

## Diagrams

![A table of what a site stores for two users who both chose the password sunflower. Ana's salt is k3 and her stored SHA-256 hash begins a9bd1427. Ben's salt is 9w and his stored hash begins ae62d392. The hashes differ because the salts differ, and the password itself is not stored. The second row is marked.](./assets/diagrams/store-a-password-as-a-salted-hash-picture-1.svg)

## Connections

- **Interactive lesson:** [Store a password as a salted hash on Quarry School](https://quarry.school/courses/computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/encryption-and-security/store-a-password-as-a-salted-hash.md)
- **Previous in unit:** [Share a key or publish one](./share-a-key-or-publish-one.md)
- **Next in unit:** [Add a second factor and spot an attack](./add-a-second-factor-and-spot-an-attack.md)
- **Builds on:** [Break a weak cipher](../../computer-science-foundations/encryption-and-security/break-a-weak-cipher.md) — A brute-force attack that tries every candidate
- **Builds on:** [Encrypt with a Caesar cipher](../../computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md) — Encryption with a key that decryption reverses
- **Comes back in:** [Add a second factor and spot an attack](../../computer-science-foundations/encryption-and-security/add-a-second-factor-and-spot-an-attack.md) — Attackers finding passwords from a leaked database or by guessing common ones
