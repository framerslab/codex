---
id: 797631bc-db3e-55a8-9677-e1ce18814921
slug: index-and-slice-a-label
title: Index and slice a label
summary: A shelf label reads `RACK27`.
extractiveSummary: A shelf label reads `RACK27`.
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
  - programming-in-python/quantities-and-text/keep-a-remainder
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/quantities-and-text/format-a-line-of-output
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  - programming-in-python/text-work-in-small-steps/split-a-short-line
  - programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Index and slice a label

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Quantities and text on [Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/index-and-slice-a-label/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/index-and-slice-a-label.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A shelf label reads `RACK27`. To copy it onto a stock card, write from left to right and fit each letter or digit into its own box. Use the box numbers to read back one letter or digit, or several in a row.

## Core Rule

With `label` as the name of the string, `label[1]` picks the character at index 1. In `label[2:5]`, 2 is the **start** and 5 is the **stop**. That takes positions 2, 3, and 4. When the start is smaller than the stop and both numbers are in the range from zero through the total number of characters, subtract the start from the stop to get the slice’s character count.

## Key Steps

1. Number the boxes from left to right, starting at 0.
2. Give the text the name `label` on the first line. The equals sign `=` tells Python to use the name on the left for the text on the right.
3. After `label`, put the position in square brackets for one character. For a slice, put the start and stop in the brackets with a colon between them.
4. To display the result, put your selection inside the parentheses of `print()`. The text `print()` displays is the **output**. For these labels, `print()` displays the text without the surrounding quotes.
5. In a text editor, type the three nonblank lines under **Code** in the worked example. Keep the blank line and start each line at the left edge. Run the file with Python 3.13. If you use the Python shell, where you can run one line at a time, type each nonblank source line after the `>>>` shown on screen and press Enter.

## Watch Out

If you start numbering at 1, you’ll pick `R` for index 1. Label that first box 0 and the next box 1 to find `A`. If you include box 5 in the slice, you’ll get `CK27`. Place your pencil on the line before box 5 and leave the `7` on the far side.

## Connections

- **Interactive lesson:** [Index and slice a label on Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/index-and-slice-a-label/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/index-and-slice-a-label.md)
- **Previous in unit:** [Keep a remainder](./keep-a-remainder.md)
- **Next in unit:** [Format a line of output](./format-a-line-of-output.md)
- **Comes back in:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — Reading a sequence position by a zero-based index
- **Comes back in:** [Split a short line](../../programming-in-python/text-work-in-small-steps/split-a-short-line.md) — Picking one item by its index, counted from 0 as in a string
- **Comes back in:** [Search and replace a fragment](../../programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment.md) — Reading an index as a position in a string
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
