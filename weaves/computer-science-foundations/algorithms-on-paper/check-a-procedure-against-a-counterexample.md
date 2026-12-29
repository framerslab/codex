---
id: e88ca0cd-067a-5692-99ee-299902cd2e8d
slug: check-a-procedure-against-a-counterexample
title: Check a procedure against a counterexample
summary: A procedure can look right and be wrong.
extractiveSummary: A procedure can look right and be wrong.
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
  - computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends
  - computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs
  - computer-science-foundations/reason-with-true-and-false/check-two-rules
  requires: *id001
  references: []
  seeAlso:
  - discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Check a procedure against a counterexample

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Algorithms on paper on [Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A procedure can look right and be wrong. One way to find out is to carry it out on inputs chosen to make it fail.

## Core Rule

A test case is an allowed input together with the output expected for it. In this unit the expected output is worked out by hand before the procedure is carried out. A procedure passes a test when it announces that output. An allowed input for which it announces anything else is a counterexample, and one counterexample shows that the procedure does not solve the problem. Passing tests cover only the inputs tried.

## Key Steps

1. Take the table of inputs and correct outputs made with the problem statement, as in lesson 1.
2. Add inputs at the extremes of what is allowed, such as the smallest allowed row. Add unusual rows too: a row with a repeated value, and a row whose numbers are all below zero.
3. Trace the procedure on each input, and write what it announces beside the expected output.
4. Mark each row pass or fail. A failed row is a counterexample.
5. For a counterexample, identify the error and correct it. One way to find it is to look for the first step where the trace differs from a correct run. Correct that step and any later step that depends on it.

## Watch Out

After several passing tests it is tempting to call the procedure correct. The three rows that pass all hold a number above `0`, which hides the mistake. The changed procedure fails only on rows whose numbers are all below `0`. Choose tests that differ from each other in kind, including inputs at the extremes of what is allowed.

A second slip is patching the counterexample alone, for instance with a new step that announces `-3` for that one row. The row `-9 -4` would then fail in the same way. Correct the steps that cause the error by restoring the first two steps of the largest-card procedure of lesson 2. Step 1 takes the first card and writes its number on the slip, and step 2 goes on with the cards that are left.

## Diagrams

![A table of four tests of the changed procedure, with the expected output and the announced output of each. For the row 4 9 2 both are 9. For the row 7 both are 7. For the row 5 5 3 both are 5. For the row -3 -8 the expected output is -3 and the procedure announces 0. That last row is marked as the counterexample.](./assets/diagrams/check-a-procedure-against-a-counterexample-picture-1.svg)

## Connections

- **Interactive lesson:** [Check a procedure against a counterexample on Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample.md)
- **Previous in unit:** [Explain when a repetition ends](./explain-when-a-repetition-ends.md)
- **Builds on:** [State inputs and outputs](../../computer-science-foundations/algorithms-on-paper/state-inputs-and-outputs.md) — Testing the expected result for an allowed input
- **Builds on:** [Check two rules against every input pair](../../computer-science-foundations/reason-with-true-and-false/check-two-rules.md) — Using a disagreeing input as a counterexample to a general claim
- **Comes back in:** [Direct proofs and proof by cases](../../discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md) — Refuting universal claims by exhibiting one concrete input satisfying hypotheses while failing the conclusion
