---
id: 3e39351e-97d6-5ed0-9515-f7dce54ea9e8
slug: recursive-formulas
title: Recursive formulas
summary: Some sequences are easier to describe by how each term comes from the one before.
extractiveSummary: Some sequences are easier to describe by how each term comes from the one before.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - sequences
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- sequences
relationships:
  prerequisites: &id001
  - college-algebra/sequences/sequences-and-explicit-formulas
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/sequences/factorial-notation
  - college-algebra/sequences/arithmetic-sequences
  - college-algebra/sequences/geometric-sequences
  - discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Recursive formulas

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Sequences on [Quarry School](https://quarry.school/courses/college-algebra/sequences/recursive-formulas/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/recursive-formulas.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Some sequences are easier to describe by how each term comes from the one before. A **recursive formula** gives a starting term and a rule for the next term: a_{1} = 3 and a_{n} = 2a_{n−1} + 1 for n ≥ 2. Here a_{n−1} is the term before a_{n}, the preceding term. Starting from 3, the rule gives 2 · 3 + 1 = 7, then 2 · 7 + 1 = 15, then 2 · 15 + 1 = 31. It is like a bank balance: this month's balance comes from last month's balance and what happened in between, and you need the opening balance to get started.

## Core Rule

A recursive formula has two parts: the starting term or terms, and a rule that gives a_{n} from earlier terms, stated with the positions n it holds for. Both parts are needed. A rule that uses the k preceding terms and holds for n ≥ k + 1 needs the k starting terms a_{1} to a_{k}.

## Key Steps

1. Write down the starting term or terms.
2. Read the rule and the values of n it holds for; a_{n−1} is the preceding term, one position before a_{n}, and a_{n−2} is the term two positions before.
3. Find the next term by putting the terms you already have into the rule.
4. Repeat, one term at a time, until you reach the position asked for.

## Watch Out

Giving the rule without the starting term. The rule a_{n} = a_{n−1} + 5 alone fits 2, 7, 12, … and also 10, 15, 20, …; a recursive formula names one sequence only when the starting term is stated as well.

## Connections

- **Interactive lesson:** [Recursive formulas on Quarry School](https://quarry.school/courses/college-algebra/sequences/recursive-formulas/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/sequences/recursive-formulas.md)
- **Previous in unit:** [Sequences and explicit formulas](./sequences-and-explicit-formulas.md)
- **Next in unit:** [Factorial notation](./factorial-notation.md)
- **Builds on:** [Sequences and explicit formulas](../../college-algebra/sequences/sequences-and-explicit-formulas.md) — Using indexed sequence terms while changing the rule to depend on an earlier term
- **Comes back in:** [Factorial notation](../../college-algebra/sequences/factorial-notation.md) — Building the value for one factorial from the preceding factorial
- **Comes back in:** [Arithmetic sequences](../../college-algebra/sequences/arithmetic-sequences.md) — Building each term from the term before it
- **Comes back in:** [Geometric sequences](../../college-algebra/sequences/geometric-sequences.md) — Building each term from the term before it
- **Comes back in:** [Recurrences and asymptotic growth](../../discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth.md) — Solving recursively defined sequences into closed-form formulas via characteristic roots
