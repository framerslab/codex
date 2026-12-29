---
id: 0cb84393-5adb-5417-a7ce-5961058318cc
slug: write-an-expected-result-check
title: Write an expected-result check
summary: A cook who has a recipe's finished weight written down can weigh the dish and see at once whether
  the two match.
extractiveSummary: A cook who has a recipe's finished weight written down can weigh the dish and see at
  once whether the two match.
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
  - programming-in-python/errors-and-tests/catch-a-specific-exception
  - programming-in-python/functions/return-a-result
  - programming-in-python/decisions/ask-a-true-or-false-question
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/errors-and-tests/keep-a-regression-case
  - python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Write an expected-result check

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Errors and tests on [Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/write-an-expected-result-check/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/write-an-expected-result-check.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cook who has a recipe's finished weight written down can weigh the dish and see at once whether the two match.

## Core Rule

When Python runs normally, `assert expression` raises an AssertionError when the expression is false and goes on to the next line when it is true (run with the -O option, Python leaves assert statements out); `assert expression, message`, with a string as the message, gives a failed check's error that message. An expected-result check compares the code's value with an answer worked out by hand.

## Key Steps

1. Choose the inputs to check: a usual one, then others the rule must also get right.
2. Work out the right answer by hand, step by step.
3. Write `assert function(input) == answer`, with a message after a comma if it helps.
4. Run the file the normal way, without the -O option, so the asserts run. In a file like this one, where the checks run one after another with no `if` or try statement around them, reaching the line after the checks means every check passed; an AssertionError whose traceback ends at one of the checks means that check's expression was false.
5. When a check fails, decide whether the code or the hand answer is wrong before changing either.

## Watch Out

Copying the expected value from the code's output for an input makes the check repeat the code's answer, right or wrong. Work the answer out by hand.

Python leaves out assert statements when it runs with optimization (the -O option). So do not use `assert` to check what a person types; in this course, input is checked with `if` or a try statement.

## Diagrams

![A table of three checks of tip. tip(200) is expected to be 30, since 200 times 15 is 3000 and 3000 floor divided by 100 is 30. tip(99) is expected to be 14, since 99 times 15 is 1485 and 1485 floor divided by 100 is 14. tip(0) is expected to be 0. All three pass. The row for tip(99) is marked.](./assets/diagrams/write-an-expected-result-check-picture-1.svg)

## Connections

- **Interactive lesson:** [Write an expected-result check on Quarry School](https://quarry.school/courses/programming-in-python/errors-and-tests/write-an-expected-result-check/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/errors-and-tests/write-an-expected-result-check.md)
- **Previous in unit:** [Catch a specific exception](./catch-a-specific-exception.md)
- **Next in unit:** [Keep a regression case](./keep-a-regression-case.md)
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — Checking the value a function returns
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — Comparing two values with ==
- **Comes back in:** [Keep a regression case](../../programming-in-python/errors-and-tests/keep-a-regression-case.md) — Writing an assert with a hand-worked expected value
- **Comes back in:** [Data lifecycle and reproducibility](../../python-for-data-science/reproducible-arrays-and-tables/data-lifecycle-and-reproducibility.md) — Writing automated assertion checks to verify row counts, schemas, and key uniqueness at pipeline boundaries.
