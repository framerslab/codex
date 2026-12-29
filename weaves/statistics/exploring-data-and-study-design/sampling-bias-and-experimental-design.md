---
id: 6427d535-fffb-5d95-b58b-83bd2bc37b63
slug: sampling-bias-and-experimental-design
title: Sampling bias and experimental design
summary: Statistical conclusions depend on the study that produced the data.
extractiveSummary: Statistical conclusions depend on the study that produced the data.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - exploring-data-and-study-design
tags:
- distilled-summary
- exploring-data-and-study-design
- mathematics
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem
  - statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests
  - machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Sampling bias and experimental design

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Exploring data and study design on [Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Statistical conclusions depend on the study that produced the data. **Random sampling** draws participants by chance from a **sampling frame** (the list used to reach the population) to reduce selection **bias** and support generalizing to that population. A **randomized controlled experiment** assigns treatments by chance to balance **confounding variables** on average across groups and support cause-and-effect conclusions. Stirring a pot of soup before dipping a spoon illustrates how random sampling gives every part of the population a known chance of selection, while randomly adding salt to half of identically poured bowls illustrates how random assignment isolates a treatment's effect.

## Core Rule

**Random sampling** (simple random sample (SRS), stratified, cluster, or systematic) supports generalizing from a sample to a population. **Random assignment** in a controlled experiment (comparing treatments against a control group or another active treatment, with replication, and using blinding or blocking where appropriate) supports cause-and-effect conclusions. An observational study alone shows association but cannot establish causation.

## Key Steps

1. Identify the target population and check who gets selected and responds: look for convenience sampling, voluntary-response bias, undercoverage, and nonresponse bias.
2. Separately check measurement quality for response bias (such as wording bias from loaded phrasing or leading questions, as well as social pressure that can distort answers even when a question is neutrally worded), which can bias results even when the sample was selected at random.
3. Distinguish random sampling methods: a simple random sample (SRS) gives every group of size n an equal chance; stratified sampling divides the population into subgroups (strata, often chosen to be internally similar) and draws a random sample inside every stratum; one-stage cluster sampling randomly selects whole clusters and surveys everyone inside them (two-stage cluster sampling subsamples within selected clusters); systematic sampling chooses a random start uniformly from the first k positions on an ordered list and then selects every kth member (if the list has a periodic pattern aligned with the step size k, the sample can be unrepresentative and lose precision).
4. Ask whether researchers actively imposed treatments on subjects (an experiment) or recorded existing traits or choices without imposing treatments (an observational study).
5. In an experiment, verify the core design elements: comparison across treatments (such as an active treatment against another treatment, a control, or a placebo), random assignment, **replication** (applying each treatment to multiple experimental units), and where appropriate, **blocking** (grouping similar units into blocks before randomly assigning treatments within each block) and blinding (**single-blind** hides treatment assignment from either the participants or the evaluators, while **double-blind** hides treatment assignment from both the participants and the evaluators measuring outcomes).

## Watch Out

Believing that a huge sample size fixes sampling bias. Collecting 100,000 voluntary replies from a partisan website describes those volunteers, and the large count alone establishes neither representativeness nor precision for the general public.

## Diagrams

![A calculation drawn in stages](./assets/diagrams/sampling-bias-and-experimental-design-picture-1.svg)

## Connections

- **Interactive lesson:** [Sampling bias and experimental design on Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md)
- **Previous in unit:** [Two-way tables and Simpson's Paradox](./two-way-tables-and-simpsons-paradox.md)
- **Builds on:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Recognizing how confounding variables distort observational comparisons unless balanced by random assignment.
- **Comes back in:** [Sampling distributions and the CLT](../../statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem.md) — Requiring random sampling so the sampling distribution centers on the true parameter without bias.
- **Comes back in:** [Two-sample and paired t-tests](../../statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md) — Using matched pairs as the tightest form of experimental blocking to cancel subject-to-subject noise.
- **Comes back in:** [Framing tasks and data splits](../../machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md) — Stratified splitting is stratified sampling with each class as a stratum: every split takes a random share of each class, so all splits keep the same class proportion.
