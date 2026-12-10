---
id: 4ed7f538-9ecd-5138-9584-851926153f29
slug: keep-a-remainder
title: Keep a remainder
summary: You have a stack of 38 postcards and display sleeves that hold six cards each.
extractiveSummary: You have a stack of 38 postcards and display sleeves that hold six cards each.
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
  - programming-in-python/quantities-and-text/group-a-calculation
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/quantities-and-text/index-and-slice-a-label
  - programming-in-python/readable-code/write-a-comment
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Keep a remainder

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Quantities and text on [Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/keep-a-remainder/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/keep-a-remainder.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

You have a stack of 38 postcards and display sleeves that hold six cards each. Fill as many sleeves as you can. The number of full sleeves is your **group count**. The number of loose cards is your **remainder**.

## Core Rule

The **total** is how many items you start with. It can be any whole number from zero up. The **group size** is how many items fit in one full group. It can be any whole number from one up. Here, whole numbers are the counts 0, 1, 2 and so on.

Put the total on the left and the group size on the right. With `//` between them, Python gives the number of full groups. With `%` between them, it gives the remainder. The remainder is smaller than the group size. When it is zero, the full groups use all the items.

## Key Steps

1. Write down the total and the group size.
2. Use `//` between those numbers to find the number of full groups.
3. Use `%` between the same numbers to find the remainder.
4. Multiply the group count by the group size and add the remainder. Check that you get the total and that the remainder is smaller than one full group.
5. When you type the program, `cards = 38` gives the name `cards` the value 38. The line `cards_per_sleeve = 6` gives the group size its own name, with underscores between the words.

## Watch Out

If you catch yourself reading `%` as “percent,” read `38 % 6` aloud as “How many cards are left?” Its answer counts two loose cards. If you swap the two results, you get two full sleeves and six loose cards. Six loose cards would fill one more sleeve, so the swap fails the remainder check.

## Connections

- **Interactive lesson:** [Keep a remainder on Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/keep-a-remainder/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/keep-a-remainder.md)
- **Previous in unit:** [Group a calculation](./group-a-calculation.md)
- **Next in unit:** [Index and slice a label](./index-and-slice-a-label.md)
- **Comes back in:** [Write a comment](../../programming-in-python/readable-code/write-a-comment.md) — // giving the number of full groups
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — // giving the number of full groups
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
