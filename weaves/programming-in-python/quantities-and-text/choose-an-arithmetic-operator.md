---
id: 6a955cf7-8a72-5aee-b252-0921ad0278c4
slug: choose-an-arithmetic-operator
title: Choose an arithmetic operator
summary: A volunteer is measuring ribbon for four display frames.
extractiveSummary: A volunteer is measuring ribbon for four display frames.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - quantities-and-text
tags:
- computing
- distilled-summary
- programming-in-python
- quantities-and-text
- quarry-school
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/quantities-and-text/group-a-calculation
  - programming-in-python/functions/compose-two-small-functions
  - programming-in-python/readable-code/choose-a-valid-name
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Choose an arithmetic operator

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Quantities and text on [Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/choose-an-arithmetic-operator/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/choose-an-arithmetic-operator.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A volunteer is measuring ribbon for four display frames. Each roll holds 6 meters. Here, `m` stands for meters. The volunteer lays out four rolls, adds a spare piece, cuts off some ribbon and shares what is left equally. Each frame needs the same length.

## Core Rule

Use `+` to add an amount, `-` to take an amount away, `*` to find the total of equal groups and `/` to share an amount equally. In `4 * 6`, the **operands** are `4` and `6`, the numbers that `*` works on.

Start with whole numbers such as `4` and `20`. To subtract, put the starting amount first and the amount you remove second. To divide, put the amount to share first and the number of shares second. The number to the right of `/` is the **divisor**. In this example, it counts the frames, so it must be at least one.

Python calls numbers such as `2.5` and `5.0` **floats**. In these examples, `/` gives a float even when the share is a whole number of meters.

## Key Steps

1. Say what is happening. Are you adding a piece, taking one away, finding the total of equal groups or sharing equally?
2. Choose the operator for that action. Put it between the two numbers in the order described above.
3. To show the result, type `print` and put the calculation inside the parentheses `(` and `)`. Type the source lines below in a file in your editor. Save it as `ribbon.py` and run it with Python 3.13. You can also follow along on paper with the printed trace, which shows the results in order.

## Watch Out

If you reach for the letter `x` when you mean “times,” type the asterisk `*`. That is Python’s multiplication sign.

Both numbers in `20 / 4` are whole numbers. The length per frame is exactly 5 m, and Python displays that result as `5.0`. The `.0` is part of how Python writes this float.

## Connections

- **Interactive lesson:** [Choose an arithmetic operator on Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/choose-an-arithmetic-operator/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/choose-an-arithmetic-operator.md)
- **Next in unit:** [Group a calculation](./group-a-calculation.md)
- **Comes back in:** [Group a calculation](../../programming-in-python/quantities-and-text/group-a-calculation.md) — Adding and multiplying numeric amounts
- **Comes back in:** [Compose two small functions](../../programming-in-python/functions/compose-two-small-functions.md) — Multiplying unit price by quantity
- **Comes back in:** [Choose a valid name](../../programming-in-python/readable-code/choose-a-valid-name.md) — `-` takes one amount away from another
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — An operator is a symbol such as `+` or `*` that tells Python what calculation to do
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
