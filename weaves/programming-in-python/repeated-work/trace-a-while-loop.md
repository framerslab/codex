---
id: 9b9df740-8eae-546f-8d44-ba165f1d8d9c
slug: trace-a-while-loop
title: Trace a while loop
summary: 'Someone filling a bucket from a tap looks at it before each scoop: if it is not full yet, one
  more scoop goes in, and then they look again.'
extractiveSummary: 'Someone filling a bucket from a tap looks at it before each scoop: if it is not full
  yet, one more scoop goes in, and then they look again.'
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
  - programming-in-python/repeated-work/choose-the-bounds-of-range
  - programming-in-python/decisions/ask-a-true-or-false-question
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/repeated-work/keep-a-running-total
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Trace a while loop

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Repeated work on [Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/trace-a-while-loop/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/trace-a-while-loop.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Someone filling a bucket from a tap looks at it before each scoop: if it is not full yet, one more scoop goes in, and then they look again. Once it is full, they stop.

## Core Rule

A while loop tests its condition before every pass. While the condition is true, it runs the indented body and, when the body reaches its end, goes back to the test; a `break` ends it sooner. When the condition is false, the program carries on with the first line after the body, and a condition that is false at the first test gives no passes.

## Key Steps

1. Write each name the condition uses, with its value before the loop.
2. Test the condition with those values. If it is false, skip to the first line after the body.
3. If it is true, run the body's lines in order and write each name's new value.
4. Find what can make the condition false at a later test: a line in the body that changes a name it reads, or a new value it reads each time, such as a reply from `input()`. If nothing can, and nothing else ends the loop, such as the `break` of this unit's last lesson, the loop will not end on its own.
5. Go back to the test with the new values, and repeat until a test is false or something ends the loop sooner.

## Watch Out

Leave out the line that changes the name, and the condition never becomes false. A countdown without `seconds = seconds - 1` displays 3 again and again and never ends. Press Control-C, the interrupt key, to stop it; Python stops the program with a KeyboardInterrupt.

The other slip is the edge of the condition. `seconds > 0` stops before 0 is displayed, and `seconds >= 0` displays 0 as well. Trace the last two tests to see which values get a pass.

## Diagrams

![A table of the four tests of a countdown loop. When seconds is 3, 2 and 1 the condition seconds > 0 is True, and the body runs. When seconds is 0 the condition is False, and the loop ends. These are the tests of the countdown worked example. The last row is marked.](./assets/diagrams/trace-a-while-loop-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a while loop on Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/trace-a-while-loop/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/trace-a-while-loop.md)
- **Previous in unit:** [Choose the bounds of range](./choose-the-bounds-of-range.md)
- **Next in unit:** [Keep a running total](./keep-a-running-total.md)
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — Testing a true-or-false condition before each pass
