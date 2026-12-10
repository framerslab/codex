---
id: aba7bbb7-83d1-595a-be55-1342b8fd667d
slug: ask-a-true-or-false-question
title: Ask a true-or-false question
summary: A fairground ride has a height bar at its gate.
extractiveSummary: A fairground ride has a height bar at its gate.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - decisions
tags:
- computing
- decisions
- distilled-summary
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/decisions/choose-a-branch
  - programming-in-python/decisions/combine-two-conditions
  - programming-in-python/repeated-work/trace-a-while-loop
  - programming-in-python/errors-and-tests/write-an-expected-result-check
  - programming-in-python/records-in-a-collection/sort-numbers-and-strings
  - programming-in-python/define-your-own-objects/build-a-class-on-another
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Ask a true-or-false question

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Decisions on [Quarry School](https://quarry.school/courses/programming-in-python/decisions/ask-a-true-or-false-question/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/ask-a-true-or-false-question.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A fairground ride has a height bar at its gate. A rider either reaches the bar or does not. The attendant never writes down how tall anyone is. The bar gives one of two answers, yes or no.

## Core Rule

A comparison has a value on each side of a comparison operator. When both sides are numbers, or both are strings, Python works out the two sides, asks the question and gives back `True` or `False`. `<`, `<=`, `>` and `>=` ask about order. `==` asks whether the two values are equal, and `!=` asks whether they differ.

Two whole numbers are equal when they are the same number. Two strings are equal when they hold the same characters in the same order, so `"Gate" == "gate"` is `False`. A string and a whole number are never equal, so `"6" == 6` is `False`. Asking about order between a string and a number, as in `"6" < 7`, stops the program with a TypeError.

## Key Steps

1. Say the question in words. For the boat program below, one question is whether the number of riders is more than the number of seats.
2. Choose the operator that matches the words. "More than" is `>`. "At least" is `>=`. "Fewer than" is `<`. "At most" is `<=`. "Exactly" is `==`. "Anything but" is `!=`.
3. Check the types. A string and a whole number are never equal, so compare a number with a number and text with text. A value that came from `input()` is text. When that text is a whole number such as `6`, `int` makes a number from it, as the second worked example shows.
4. Work out each side to one value. Do any arithmetic first.
5. Ask the question about those two values and write `True` or `False`.

## Watch Out

The usual slip is typing `=` where you mean `==`. In the Shell, `riders = 6` gives the name a value and shows nothing. `riders == 6` asks the question and shows `True` or `False`. When a comparison shows nothing, count the equals signs.

A quieter slip is comparing text with a number. `"6" == 6` is `False`, and Python raises no error to warn you. If the value came from `input()` and holds a whole number, make a number from it with `int` before you compare it with a number.

The two-character operators have one spelling each. Write `>=`, `<=` and `!=` with the `=` second. `=>` and `=<` are not Python operators. A file that holds one stops with a SyntaxError before its first line runs.

## Connections

- **Interactive lesson:** [Ask a true-or-false question on Quarry School](https://quarry.school/courses/programming-in-python/decisions/ask-a-true-or-false-question/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/ask-a-true-or-false-question.md)
- **Next in unit:** [Choose a branch](./choose-a-branch.md)
- **Comes back in:** [Choose a branch](../../programming-in-python/decisions/choose-a-branch.md) — Evaluating `weight > 23` as `True` or `False`
- **Comes back in:** [Combine two conditions](../../programming-in-python/decisions/combine-two-conditions.md) — Writing `age > 12` and `age < 18` as complete comparisons
- **Comes back in:** [Trace a while loop](../../programming-in-python/repeated-work/trace-a-while-loop.md) — Testing a true-or-false condition before each pass
- **Comes back in:** [Write an expected-result check](../../programming-in-python/errors-and-tests/write-an-expected-result-check.md) — Comparing two values with ==
- **Comes back in:** [Sort numbers and strings](../../programming-in-python/records-in-a-collection/sort-numbers-and-strings.md) — Comparing two numbers or two strings by order
- **Comes back in:** [Build a class on another](../../programming-in-python/define-your-own-objects/build-a-class-on-another.md) — A question Python works out gives back one of the two Boolean values, `True` or `False`
- **Comes back in:** [Keep clear of the keywords](../../programming-in-python/readable-code/keep-clear-of-the-keywords.md) — True and False are the Boolean values
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — == compares two values and gives True or False
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
