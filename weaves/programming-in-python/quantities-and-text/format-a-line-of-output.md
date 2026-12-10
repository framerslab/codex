---
id: dba0f928-2a06-5583-846b-8fe42fb351f0
slug: format-a-line-of-output
title: Format a line of output
summary: A volunteer writes shelf lengths on small bin cards.
extractiveSummary: A volunteer writes shelf lengths on small bin cards.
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
  prerequisites: &id001
  - programming-in-python/quantities-and-text/index-and-slice-a-label
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Format a line of output

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Quantities and text on [Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/format-a-line-of-output/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/format-a-line-of-output.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A volunteer writes shelf lengths on small bin cards. Every card follows the same pattern. Write the shelf name, a colon and a space, the length with two digits after the decimal point, then a space and `m`. On these cards, `m` stands for meters. Read `Oak: 3.50 m` as “Oak, three point five zero meters.”

## Core Rule

Put `f` right before the opening quote. Inside the quotes, put the names whose values you want to use inside braces. Type the literal pieces where they should appear. Write `:.2f` after the number’s name inside its braces. For the lengths on these cards, `.2f` writes out two places after the decimal point, adding a zero or rounding the displayed number as needed.

In these examples, `print(...)` displays the finished text and then adds a newline, which ends the line.

## Key Steps

1. Give each value a name. Put the shelf name in quotes and write the length as a number. On each line, `=` gives the name on the left the value on the right.
2. Inside `print(...)`, start the template with `f"`. Write `{name}` where the shelf name goes. Type a colon and one space after it.
3. Add `{length:.2f}`, then one space and `m`. Type the closing quote and the closing parenthesis `)`.
4. Predict the printed line. Read the name, the colon and space, the number with two digits after the decimal point, then the space and unit.

## Watch Out

If you see braces in the printed line, check for the `f` before the opening quote. In this example, leaving it out makes Python print the text inside the quotes as written, braces and all. With the prefix in place, the format instruction controls the number’s appearance on the card. `length` still holds `3.5` after the program prints `3.50`.

## Connections

- **Interactive lesson:** [Format a line of output on Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/format-a-line-of-output/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/format-a-line-of-output.md)
- **Previous in unit:** [Index and slice a label](./index-and-slice-a-label.md)
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
