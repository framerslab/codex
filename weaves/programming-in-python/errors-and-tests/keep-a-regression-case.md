---
id: 843ae5ca-bcd0-57dd-83bd-93d37402c82a
slug: keep-a-regression-case
title: Keep a regression case
summary: A bridge inspector who once found a cracked bolt checks that bolt on every later visit, as well
  as the usual ones.
extractiveSummary: A bridge inspector who once found a cracked bolt checks that bolt on every later visit,
  as well as the usual ones.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - errors-and-tests
tags:
- computing
- distilled-summary
- errors-and-tests
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/errors-and-tests/write-an-expected-result-check
  - programming-in-python/errors-and-tests/reduce-it-to-one-input
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Keep a regression case

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Errors and tests on [Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/keep-a-regression-case/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/keep-a-regression-case.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A bridge inspector who once found a cracked bolt checks that bolt on every later visit, as well as the usual ones.

## Core Rule

In this course, when a bug is fixed, a check is added for the input that showed it, with the fixed result as the expected value, beside checks of a usual input and of other edges of the rule. The tutorial advises running tests often.

## Key Steps

1. Take the failing input that the reduced program kept.
2. Decide the right result for that input and write it down.
3. Fix the code, then add `assert` with that input and that result.
4. Keep a check for a usual input beside it, and one for another edge of the rule, such as a remainder that is dropped.
5. Run all the checks often, as the tutorial advises for tests. Run them after each change too, and leave the kept check in place.

## Watch Out

Deleting the check that once failed because the code now passes it throws away the one check that knows about the bug. Keep it.

A check written only for the input that failed misses a fix that breaks the usual case. Keep a usual input beside it.

## Diagrams

![A table of the three checks kept for share. share(12, 4) is the usual case and should be 3. share(12, 5) drops a remainder and should be 2. share(12, 0) is the input that once failed, and its check in this lesson's worked example expects 0, the value the fixed share returns when people is 0, because its if statement runs return 0 for that input. The row for share(12, 0) is marked.](./assets/diagrams/keep-a-regression-case-picture-1.svg)

## Connections

- **Interactive lesson:** [Keep a regression case on Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/keep-a-regression-case/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/keep-a-regression-case.md)
- **Previous in unit:** [Write an expected-result check](./write-an-expected-result-check.md)
- **Builds on:** [Write an expected-result check](../../programming-in-python/errors-and-tests/write-an-expected-result-check.md) — Writing an assert with a hand-worked expected value
- **Builds on:** [Reduce it to one input](../../programming-in-python/errors-and-tests/reduce-it-to-one-input.md) — Keeping the small failing input the reduction found
