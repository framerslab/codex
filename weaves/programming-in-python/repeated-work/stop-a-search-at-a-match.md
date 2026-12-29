---
id: 733de2ad-e3e5-5d64-9cef-b9b7bf77c733
slug: stop-a-search-at-a-match
title: Stop a search at a match
summary: Someone looking for keys opens one drawer after another.
extractiveSummary: Someone looking for keys opens one drawer after another.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - repeated-work
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- repeated-work
relationships:
  prerequisites: &id001
  - programming-in-python/repeated-work/keep-a-running-total
  - programming-in-python/repeated-work/read-a-for-loop
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Stop a search at a match

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Repeated work on [Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/stop-a-search-at-a-match/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/stop-a-search-at-a-match.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Someone looking for keys opens one drawer after another. When the keys turn up, they stop: the drawers further along are not opened.

## Core Rule

A `break` line ends the nearest loop around it at once, skips the rest of that pass and every later pass, and the program carries on with the first line after the loop. After a `break`, a for loop's name keeps its current item.

## Key Steps

1. Above the loop, set any name that the program reads after the loop and that only a match changes, such as `found = False`.
2. Write the test that marks a match, and put it in an `if` inside the body.
3. Inside that `if`, do what the match needs, such as setting `found = True`, and then write `break`.
4. Trace the passes until the test is true. At the `break`, jump to the first line after the loop.
5. Check the case with no match. A for loop runs to its end, and a name that only a match changes, such as `found`, still holds the value it was given above the loop. A `while True:` loop that reads input and meets no match keeps reading; when the input runs out, `input()` stops the program with an EOFError.

## Watch Out

A message about a miss written in the body after the match test runs on every pass that misses: in a search for a space, once for each character before the space, or once for every character of a string with no space. Decide after the loop, with a name such as `found`, whether the search found nothing.

In a `while True:` loop, the test never ends the loop. If the test before the `break` is never true for the replies typed, as when each reply is compared with `"Done"` and the person types done each time, the loop keeps asking. It stops only with an error: an EOFError when the input runs out, or a KeyboardInterrupt when you press Control-C, the interrupt key.

## Diagrams

![A table of the passes of a loop that searches the string plan B for a space. On passes 1 to 4 the characters p, l, a and n do not match and are displayed. On pass 5 the space matches and break ends the loop. The character B is never reached. These are the passes of the first worked example. The row for the match is marked.](./assets/diagrams/stop-a-search-at-a-match-picture-1.svg)

## Connections

- **Interactive lesson:** [Stop a search at a match on Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/stop-a-search-at-a-match/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/stop-a-search-at-a-match.md)
- **Previous in unit:** [Keep a running total](./keep-a-running-total.md)
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — Tracing each item in order when a search finds no match
