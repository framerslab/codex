---
id: ecfa67a6-619d-542a-995c-de5c70e88533
slug: state-inputs-and-outputs
title: State inputs and outputs
summary: A friend slides a row of number cards across the table and asks for the largest number.
extractiveSummary: A friend slides a row of number cards across the table and asks for the largest number.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction
  - computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# State inputs and outputs

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Algorithms on paper on [Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A friend slides a row of number cards across the table and asks for the largest number. Before you plan a single step, settle two things: what you are given, and what you must hand back.

## Core Rule

A problem statement names the input, says which inputs are allowed and names the output each allowed input needs. An algorithm solves the problem when it ends with the correct output for every allowed input.

## Key Steps

1. Write the word Input and say what the algorithm is given. For the card problem, that is a row of cards.
2. Add the limits on the input: how many items, and of what kind. Here the limits are one or more cards, each showing an integer.
3. Write the word Output and say what must be handed back. Here it is the largest number in the row.
4. Choose three or four allowed inputs. Include the smallest allowed input. For the card problem, add a row with a repeated number as well.
5. Work out the correct output for each chosen input by hand and write it beside the input. Keep the table for testing.

## Watch Out

The common slip is writing steps before the limits are settled. A statement that says a row of cards and stops there leaves the empty row open. One reader decides the output is `0`, and another decides there is none. Decide which inputs are allowed and write the decision into the statement. In this unit the empty row is not allowed.

A second slip is naming the wrong output. The largest number in `5 5 3` is `5`. The position of the largest card is a different output, and for this row two positions hold it.

## Diagrams

![A table of four input rows and their outputs. The row 4 9 2 needs the output 9. The row 7 needs 7. The row 5 5 3 needs 5. The row -3 -8 needs -3. The one-card row and the row of negative numbers are marked.](./assets/diagrams/state-inputs-and-outputs-picture-1.svg)

## Connections

- **Interactive lesson:** [State inputs and outputs on Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs.md)
- **Next in unit:** [Write an unambiguous instruction](./write-an-unambiguous-instruction.md)
- **Comes back in:** [Check a procedure against a counterexample](../../computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample.md) — Testing the expected result for an allowed input
