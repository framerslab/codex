---
id: 5185d814-5118-54be-a08b-73d1c2b98f85
slug: q-learning-and-exploration
title: Q-learning and exploration
summary: In real environments, agents rarely receive the exact transition probabilities `P(s' | s, a)`
  upfront; they learn **model-free** from sampled experience `(s, a, r, s')`.
extractiveSummary: In real environments, agents rarely receive the exact transition probabilities `P(s'
  | s, a)` upfront; they learn **model-free** from sampled experience `(s, a, r, s')`.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - machine-learning
  - reinforcement-learning-foundations
tags:
- computing
- distilled-summary
- machine-learning
- quarry-school
- reinforcement-learning-foundations
relationships:
  prerequisites: &id001
  - machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Q-learning and exploration

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Reinforcement learning foundations on [Quarry School](https://quarry.school/courses/machine-learning/reinforcement-learning-foundations/q-learning-and-exploration/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/reinforcement-learning-foundations/q-learning-and-exploration.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In real environments, agents rarely receive the exact transition probabilities `P(s' | s, a)` upfront; they learn **model-free** from sampled experience `(s, a, r, s')`. **Tabular Q-learning** maintains a lookup table `Q[s, a]` and updates it after each nonterminal transition using a **temporal-difference (TD)** bootstrap step: `Q[s, a] ← Q[s, a] + α · (r + γ max_{a'} Q[s', a'] − Q[s, a])`, where `δ = r + γ max_{a'} Q[s', a'] − Q[s, a]` is the **TD error** (at terminal transitions, the target is `r` alone).

## Core Rule

Update `Q[s, a]` using the terminal-aware TD target (`r` alone when `done=True`, otherwise `r + γ max Q[s', :]`), explore with a decaying epsilon-greedy schedule, and evaluate trained policies with `eps = 0` on fresh random seeds.

## Key Steps

1. Initialize table `Q` of shape `(|S|, |A|)` to zeros (or small optimistic values to encourage visiting untried actions).
2. Choose action `a` via epsilon-greedy: random action if `rng.random() < eps`, else `argmax_a Q[s, a]` with random tie-breaking.
3. Compute the TD target as `r` if `s'` is terminal (`done`), else `r + gamma * np.max(Q[s_next])`.
4. Apply `Q[s, a] += alpha * (td_target - Q[s, a])` with step size `α` around `0.1` to `0.5` and decay `eps` across episodes.
5. Evaluate the learned greedy policy (`eps = 0`) across multiple test episodes rather than judging solely by noisy training returns.

## Watch Out

Forgetting to zero out the bootstrap term at terminal states (`if done: target = r` instead of `r + gamma * max(Q[s_next])`) corrupts terminal values whenever `Q[terminal]` is nonzero or states wrap around. A second bug is decaying `eps` to `0` too quickly under zero initialization: if one suboptimal action keeps a positive estimate while untried actions remain at zero, a purely greedy agent can get stuck choosing that suboptimal action instead of exploring higher-return paths.

## Diagrams

![A line chart of average episode return rising across training episodes from -40 at episode 0 through -10 at 100, 18 at 200, 42 at 300, 56 at 400, to a final plotted value of 62 at episode 500.](./assets/diagrams/q-learning-and-exploration-picture-1.svg)

## Connections

- **Interactive lesson:** [Q-learning and exploration on Quarry School](https://quarry.school/courses/machine-learning/reinforcement-learning-foundations/q-learning-and-exploration/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/reinforcement-learning-foundations/q-learning-and-exploration.md)
- **Previous in unit:** [MDPs and the Bellman equation](./mdps-policies-and-bellman-equations.md)
- **Builds on:** [MDPs and the Bellman equation](../../machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations.md) — Tabular Q-learning turns the Bellman optimality equation into sample-based TD updates without knowing P.
