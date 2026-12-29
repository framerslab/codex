---
id: 33ccf747-0852-5b05-8f7f-c58e8563160f
slug: write-an-unambiguous-instruction
title: Write an unambiguous instruction
summary: Ask two friends to pick out a big card from the same row, and they may pick different cards.
extractiveSummary: Ask two friends to pick out a big card from the same row, and they may pick different
  cards.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - algorithms-on-paper
tags:
- algorithms-on-paper
- computer-science-foundations
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/algorithms-on-paper/trace-a-decision
  - computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Write an unambiguous instruction

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Algorithms on paper on [Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Ask two friends to pick out a big card from the same row, and they may pick different cards. The instruction has more than one reading. An instruction is **ambiguous** when two readers could follow it in different ways. An instruction is **unambiguous** when it has exactly one reading.

## Core Rule

Each step of an algorithm has exactly one reading. The steps are carried out in the order written unless a step says where to go next. Two readers who follow the same steps on the same input do the same things and reach the same output.

## Key Steps

1. Number the steps and write each one as a short instruction.
2. Give a name to each thing the steps use, such as the noted number, and use the same name every time.
3. Replace each vague word with a test a reader can carry out. Step 3 of the largest-card procedure does not say a big card. It names one card, the card taken in step 2, and one test: its number is larger than the noted number.
4. For each question a step asks, say what to do for yes. Say what to do for no as well, unless the reader then goes on to the next step in order, as after step 3 of the largest-card procedure. Step 2 covers both answers: go to step 5 when no card is left, and take the next card otherwise.
5. Say where to go after a step whenever that is not the next step in order.

## Watch Out

The usual gap is a case nobody wrote down. Suppose step 2 said only this: take the next card. On the row `4 9 2` a reader reaches the end of the row with no instruction for what comes next. One reader stops, and another starts again from the first card. Write the instruction for the case where no card is left.

A second question sits in the word larger. If step 3 acted for a card that is larger than or equal to the noted number, the row `5 5 3` would still give `5`, and the reader would rewrite the slip one more time on the way. Each wording has one reading. The step must say which of the two it means.

## Diagrams

![A table of two instructions and the card each of two readers picks from the row 4 9 2. Told to pick a big card, the first reader picks 9 and the second picks 4. Told to pick the largest card, both pick 9. The row for the largest card is marked.](./assets/diagrams/write-an-unambiguous-instruction-picture-1.svg)

## Connections

- **Interactive lesson:** [Write an unambiguous instruction on Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction.md)
- **Previous in unit:** [State inputs and outputs](./state-inputs-and-outputs.md)
- **Next in unit:** [Trace a decision](./trace-a-decision.md)
- **Comes back in:** [Encrypt with a Caesar cipher](../../computer-science-foundations/encryption-and-security/encrypt-with-a-caesar-cipher.md) — A step that states what to do at its edge case, so it has one reading
