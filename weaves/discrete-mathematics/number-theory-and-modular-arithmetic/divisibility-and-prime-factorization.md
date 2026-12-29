---
id: 2f209dfc-0c3e-541e-9db4-bee1876fcd94
slug: divisibility-and-prime-factorization
title: Divisibility and prime factorization
summary: 'Picture sorting a pile of items into equal groups of size b with a small leftover pile smaller
  than b: when zero leftovers remain, b **divides** the total (written b ∣ a).'
extractiveSummary: 'Picture sorting a pile of items into equal groups of size b with a small leftover
  pile smaller than b: when zero leftovers remain, b **divides** the total (written b ∣ a).'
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
  - discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout
  - discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Divisibility and prime factorization

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Number theory and cryptography on [Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture sorting a pile of items into equal groups of size b with a small leftover pile smaller than b: when zero leftovers remain, b **divides** the total (written b ∣ a). Even for negative totals, picking the right group count leaves a unique nonnegative leftover, and every whole number from 2 upward breaks into one unique collection of prime building blocks.

## Core Rule

For every integer a and positive integer b, there are unique integers q and r with a = bq + r and 0 ≤ r < b. Every integer n ≥ 2 has a unique prime factorization up to factor order, and every composite integer n has a prime divisor p ≤ √{n}.

## Key Steps

1. Check divisibility directly through the definition b = ak (never confuse the vertical bar 'a ∣ b' with the fraction a/b).
2. Use the linear-combination rule: if d ∣ a and d ∣ b, then d ∣ (ma + nb) for all integers m and n.
3. Apply the Division Algorithm with 0 ≤ r < b: choose q as the greatest integer with bq ≤ a (equivalently, if a calculator truncates a/b toward zero by dropping the fractional part, subtract 1 from q only when a negative dividend leaves a negative remainder; for −14 divided by 7, exact division already gives q = −2 and r = 0).
4. Test primality of an integer n ≥ 2 by trial dividing only by primes p with p² ≤ n (equivalently p ≤ √{n}).
5. For positive integers a and b, gcd(a, b) is the greatest positive integer dividing both a and b, and lcm(a, b) is the smallest positive integer divisible by both a and b; from their prime factorizations, take the minimum exponent at each prime for gcd(a, b) and the maximum exponent for lcm(a, b) (treating any absent prime as exponent 0, and 1 as the empty product with all exponents 0), then check gcd(a, b) · lcm(a, b) = ab.

## Watch Out

Writing a ∣ b when you mean the fraction a/b (a ∣ b is a True/False proposition, not a number) or letting a remainder r be negative when dividing a negative integer.

## Diagrams

![One prime factor tree of 84 (unique multiset of prime leaves)](./assets/diagrams/divisibility-and-prime-factorization-picture-1.svg)

## Connections

- **Interactive lesson:** [Divisibility and prime factorization on Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization.md)
- **Next in unit:** [Euclidean algorithm and Bézout](./euclidean-algorithm-and-bezout.md)
- **Builds on:** [Strong induction and invariants](../../discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md) — Building on strong induction's existence proof of prime factorization to establish the Fundamental Theorem of Arithmetic
- **Comes back in:** [Euclidean algorithm and Bézout](../../discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout.md) — Using linear-combination divisibility and the Division Algorithm to justify gcd(a, b) = gcd(b, a mod b)
- **Comes back in:** [Euler's totient, Fermat, and RSA](../../discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa.md) — Using prime factorization structure n = pq where multiplying primes is fast while recovering φ(n) is as hard as factoring n
