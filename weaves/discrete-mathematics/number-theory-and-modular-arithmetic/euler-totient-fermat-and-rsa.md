---
id: 679976f6-c9aa-5325-825c-4683e59fe4cc
slug: euler-totient-fermat-and-rsa
title: Euler's totient, Fermat, and RSA
summary: Picture an open padlock that anyone can snap shut while a private combination built from two
  secret primes unlocks it.
extractiveSummary: Picture an open padlock that anyone can snap shut while a private combination built
  from two secret primes unlocks it.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - number-theory-and-modular-arithmetic
tags:
- discrete-mathematics
- distilled-summary
- mathematics
- number-theory-and-modular-arithmetic
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt
  - discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization
  - computer-science-foundations/encryption-and-security/share-a-key-or-publish-one
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Euler's totient, Fermat, and RSA

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Number theory and cryptography on [Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture an open padlock that anyone can snap shut while a private combination built from two secret primes unlocks it. Watch repeated powers of a number coprime to a modulus: modulo 5, the powers of 2 cycle through 2, 4, 3, 1 and repeat every 4 steps (so 4 is the shortest cycle length, or shortest period, returning to 1). **Fermat's Little Theorem** guarantees that for a prime modulus p, this shortest period always divides p − 1. **Euler's Theorem** extends that guarantee to any modulus n using the count of integers in 1..n coprime to n (**Euler's totient** φ(n)), so the shortest period always divides φ(n). Finally, **RSA public-key cryptography** picks exponents e and d whose product leaves remainder 1 modulo φ(n) (inverse exponents on the cycle), so raising a message to e locks it and raising the result to d restores the original message.

## Core Rule

For prime p with p not dividing a: a^{p − 1} ≡ 1 (mod p). For coprime (a, n): a^{φ(n)} ≡ 1 (mod n), with φ(p^{k}) = p^{k} − p^{k − 1} and φ(mn) = φ(m)φ(n) when gcd(m, n) = 1. In this lesson's RSA construction, n = pq for distinct primes p and q, positive integers e and d satisfy ed ≡ 1 (mod (p − 1)(q − 1)), encrypt c ≡ m^{e} (mod n), and decrypt m ≡ c^{d} (mod n).

## Key Steps

1. To compute φ(n), factor n into prime powers and multiply φ(pᵢ^{kᵢ}) = pᵢ^{kᵢ − 1}(pᵢ − 1) across distinct primes.
2. Reduce a large nonnegative exponent k in a^{k} mod n by taking the remainder r = k mod φ(n) when gcd(a, n) = 1 (or r = k mod (p − 1) when n = p is prime and p does not divide a).
3. Set up textbook RSA keys (a mathematical demonstration, not production cryptography): pick distinct primes p and q with lcm(p − 1, q − 1) > 2, compute n = pq and φ(n) = (p − 1)(q − 1), pick an integer e > 1 with gcd(e, φ(n)) = 1 and e ≢ 1 (mod lcm(p − 1, q − 1)) (an exponent with e ≡ 1 (mod lcm(p − 1, q − 1)), such as e = 21 for p = 5, q = 11 where lcm(4, 10) = 20, leaves every message m unchanged modulo n), and solve ed ≡ 1 (mod φ(n)) via Extended Euclid for a positive integer d (such as the least positive representative in {1, ..., φ(n) − 1}).
4. In this textbook demonstration, encrypt a message integer 0 ≤ m < n by computing ciphertext c = m^{e} mod n using repeated squaring (practical RSA implementations apply a secure randomized padding and encoding scheme such as OAEP before exponentiation).
5. Decrypt ciphertext c by computing c^{d} mod n, which satisfies c^{d} ≡ m^{ed} ≡ m (mod n), so c^{d} mod n = m^{ed} mod n = m for 0 ≤ m < n.

## Watch Out

Computing the RSA decryption exponent d as e⁻¹ mod n instead of e⁻¹ mod φ(n), or reducing exponents modulo φ(n) when gcd(a, n) > 1. Coprimality gcd(a, n) = 1 guarantees exponent reduction modulo φ(n) holds for every nonnegative exponent; for a noncoprime base it can hold for some exponents (for example, 2^{k} ≡ 2^{k mod 2} (mod 6) with φ(6) = 2 holds for every positive odd k), yet is unreliable in general (for instance, φ(8) = 4 while 2⁴ ≡ 0 (mod 8) and 2⁰ ≡ 1 (mod 8)).

## Diagrams

![RSA public-key protocol](./assets/diagrams/euler-totient-fermat-and-rsa-picture-1.svg)

## Connections

- **Interactive lesson:** [Euler's totient, Fermat, and RSA on Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa.md)
- **Previous in unit:** [Modular arithmetic and the CRT](./modular-arithmetic-and-crt.md)
- **Builds on:** [Modular arithmetic and the CRT](../../discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt.md) — Solving ed ≡ 1 (mod φ(n)) with modular inverses and verifying RSA decryption across all messages with CRT
- **Builds on:** [Divisibility and prime factorization](../../discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization.md) — Using prime factorization structure n = pq where multiplying primes is fast while recovering φ(n) is as hard as factoring n
- **Builds on:** [Share a key or publish one](../../computer-science-foundations/encryption-and-security/share-a-key-or-publish-one.md) — Connecting public-key encryption concepts to the concrete modular arithmetic equations of RSA
