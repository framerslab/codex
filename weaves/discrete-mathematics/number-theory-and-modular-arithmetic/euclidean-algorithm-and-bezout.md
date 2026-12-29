---
id: 0d0569c0-656a-5eed-a07c-7dbea6493469
slug: euclidean-algorithm-and-bezout
title: Euclidean algorithm and Bézout
summary: 'Imagine measuring water with two unmarked jugs: repeatedly pouring full multiples of the smaller
  jug out of the larger jug shrinks the leftover amount without ever changing the smallest positive volume
  obtainable by...'
extractiveSummary: 'Imagine measuring water with two unmarked jugs: repeatedly pouring full multiples
  of the smaller jug out of the larger jug shrinks the leftover amount without ever changing the smallest
  positive volume obtainable by...'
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
  - discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Euclidean algorithm and Bézout

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Number theory and cryptography on [Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine measuring water with two unmarked jugs: repeatedly pouring full multiples of the smaller jug out of the larger jug shrinks the leftover amount without ever changing the smallest positive volume obtainable by combining fills and pours of the two jug sizes. The **Euclidean algorithm** repeats that remainder step to find **gcd(a, b)** without factoring, and reversing those pours in the **Extended Euclidean algorithm** builds **Bézout coefficients** s, t ∈ ℤ satisfying sa + tb = gcd(a, b).

## Core Rule

For b > 0, gcd(a, b) = gcd(b, a mod b), stopping at gcd(d, 0) = |d| (which equals d when d ≥ 0 at the end of the remainder algorithm). Back-substituting each remainder r = a − bq expresses gcd(a, b) = sa + tb, and gcd(a, b) = 1 iff 1 = sa + tb for some s, t ∈ ℤ.

## Key Steps

1. Handle zero inputs directly: if b = 0 and a ≠ 0, then gcd(a, 0) = |a| with Bézout coefficients s = 1 (if a > 0) or s = −1 (if a < 0) and t = 0; if a = 0 and b ≠ 0, then gcd(0, b) = |b| with s = 0 and t = 1 (if b > 0) or t = −1 (if b < 0); if a = b = 0, then gcd(0, 0) = 0 with s = t = 0.
2. For nonzero inputs a and b, normalize to positive integers (a', b') = (|a|, |b|) (recording the original signs and whether you swap so a' ≥ b' to save at most one step), then divide a' by b' to write a' = b'q + r with 0 ≤ r < b'.
3. Replace (a', b') with (b', r) and repeat until a division leaves remainder 0; the GCD is the divisor in that final exact division (equivalently, the first entry of the terminal pair (d, 0), as in 12 = 2 · 6 + 0 giving gcd(12, 6) = 6).
4. To find Bézout coefficients (u, v) for the normalized pair (a', b'): if the first division is exact (a' = b'q), take u = 0 and v = 1 (since 0 · a' + 1 · b' = b'); otherwise rearrange each division with a nonzero remainder into r = dividend − quotient · divisor, start from the last nonzero remainder, and substitute earlier remainder equations upward until u · a' + v · b' = d.
5. Convert (u, v) back to Bézout coefficients (s, t) for the original (a, b): undo any swap first (swapping u and v back if a' and b' were swapped), then negate the coefficient of each input that was originally negative (for example, 1(15) + (−2)(6) = 3 gives s = −1 and t = −2 for the original pair (−15, 6) because (−1)(−15) + (−2)(6) = 3).

## Watch Out

Multiplying out products like 3 · 21 = 63 during Extended Euclidean back-substitution hides the Bézout coefficients in that line; return to the last symbolic line where the remainders stayed unexpanded and collect their coefficients from there.

## Diagrams

![Euclidean algorithm remainder chain](./assets/diagrams/euclidean-algorithm-and-bezout-picture-1.svg)

## Connections

- **Interactive lesson:** [Euclidean algorithm and Bézout on Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout.md)
- **Previous in unit:** [Divisibility and prime factorization](./divisibility-and-prime-factorization.md)
- **Next in unit:** [Modular arithmetic and the CRT](./modular-arithmetic-and-crt.md)
- **Builds on:** [Divisibility and prime factorization](../../discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization.md) — Using linear-combination divisibility and the Division Algorithm to justify gcd(a, b) = gcd(b, a mod b)
- **Comes back in:** [Modular arithmetic and the CRT](../../discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt.md) — Extracting modular multiplicative inverses directly from Bézout's identity sa + tm = 1
