---
id: b48dff99-f2fc-5737-92f5-ef8fe80b1096
slug: modular-arithmetic-and-crt
title: Modular arithmetic and the CRT
summary: 'Think of a clock face that wraps every integer onto one of m dial positions: two numbers are
  **congruent modulo m** (written **a ≡ b (mod m)**) when they land on the same dial position, meaning
  m divides their...'
extractiveSummary: 'Think of a clock face that wraps every integer onto one of m dial positions: two numbers
  are **congruent modulo m** (written **a ≡ b (mod m)**) when they land on the same dial position, meaning
  m divides their...'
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
  - discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout
  - discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Modular arithmetic and the CRT

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Number theory and cryptography on [Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a clock face that wraps every integer onto one of m dial positions: two numbers are **congruent modulo m** (written **a ≡ b (mod m)**) when they land on the same dial position, meaning m divides their difference. You can add, subtract, and multiply right on the dial, and undo multiplication with a **modular multiplicative inverse** whenever a and m are coprime (sharing no positive factor above 1). That same coprimality condition lets two cycles like day of the week (length 7) and day of a 30-day cycle align into every pair once across a 210-day window without repeating early, illustrating the **Chinese Remainder Theorem (CRT)**, which stitches remainders across pairwise coprime moduli into one unique residue modulo their product.

## Core Rule

For a positive integer modulus m > 0, if a ≡ b (mod m) and c ≡ d (mod m), then a + c ≡ b + d and ac ≡ bd (mod m). A linear congruence ax ≡ b (mod m) has solutions iff d = gcd(a, m) divides b, reducing to (a/d)x ≡ (b/d) (mod m/d) with a unique solution mod m/d (and d solutions mod m; unique mod m when d = 1 via x ≡ a⁻¹b). For positive integer moduli m₁, ..., m_{k} that are pairwise coprime, any system x ≡ aᵢ (mod mᵢ) has a unique solution modulo M = m₁···m_{k}.

## Key Steps

1. Reduce intermediate sums, products, and bases modulo m at every step to keep numbers small.
2. Compute large modular powers b^{e} mod m via binary repeated squaring rather than computing b^{e} directly.
3. Find a⁻¹ mod m by running the Extended Euclidean algorithm on (a, m) to get d = gcd(a, m) and sa + tm = d: if d > 1, stop and report that no inverse exists; if d = 1, reduce s modulo m to obtain a⁻¹ ≡ s (mod m).
4. Solve a linear congruence ax ≡ b (mod m) by finding d = gcd(a, m): if d does not divide b, zero solutions exist; otherwise divide a, b, and m by d to get (a/d)x ≡ (b/d) (mod m/d) with gcd(a/d, m/d) = 1, multiply by (a/d)⁻¹ mod (m/d) for the unique residue modulo m/d, and lift to d solutions modulo m by adding multiples of m/d.
5. Combine a pairwise coprime CRT system x ≡ aᵢ (mod mᵢ) with M = ∏ mᵢ, Mᵢ = M / mᵢ, and yᵢ ≡ Mᵢ⁻¹ (mod mᵢ) into x ≡ ∑ aᵢ Mᵢ yᵢ (mod M).

## Watch Out

Canceling a common factor c from ac ≡ bc (mod m) without checking gcd(c, m) = 1, or reducing an exponent modulo the base modulus m as if exponents obeyed the same congruence rules as bases.

## Diagrams

![Chinese Remainder Theorem bijection](./assets/diagrams/modular-arithmetic-and-crt-picture-1.svg)

## Connections

- **Interactive lesson:** [Modular arithmetic and the CRT on Quarry School](https://quarry.school/courses/discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt.md)
- **Previous in unit:** [Euclidean algorithm and Bézout](./euclidean-algorithm-and-bezout.md)
- **Next in unit:** [Euler's totient, Fermat, and RSA](./euler-totient-fermat-and-rsa.md)
- **Builds on:** [Euclidean algorithm and Bézout](../../discrete-mathematics/number-theory-and-modular-arithmetic/euclidean-algorithm-and-bezout.md) — Extracting modular multiplicative inverses directly from Bézout's identity sa + tm = 1
- **Builds on:** [Relations and equivalence classes](../../discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes.md) — Viewing congruence modulo m as an equivalence relation partitioning ℤ into m residue classes
- **Comes back in:** [Euler's totient, Fermat, and RSA](../../discrete-mathematics/number-theory-and-modular-arithmetic/euler-totient-fermat-and-rsa.md) — Solving ed ≡ 1 (mod φ(n)) with modular inverses and verifying RSA decryption across all messages with CRT
