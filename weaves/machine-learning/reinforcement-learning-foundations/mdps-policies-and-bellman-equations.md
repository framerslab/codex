---
id: f3533248-7483-56a0-8a1b-744812ca7a67
slug: mdps-policies-and-bellman-equations
title: MDPs and the Bellman equation
summary: Supervised learning predicts on independent snapshots; **reinforcement learning (RL)** learns
  from sequential interaction where today's action changes tomorrow's states and rewards.
extractiveSummary: Supervised learning predicts on independent snapshots; **reinforcement learning (RL)**
  learns from sequential interaction where today's action changes tomorrow's states and rewards.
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
  - machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits
  requires: *id001
  references:
  - linear-algebra
  - programming-in-python
  - statistics
  seeAlso:
  - machine-learning/reinforcement-learning-foundations/q-learning-and-exploration
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# MDPs and the Bellman equation

> **Distilled Summary** — Part of [Machine Learning](https://quarry.school/courses/machine-learning/) → Reinforcement learning foundations on [Quarry School](https://quarry.school/courses/machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Supervised learning predicts on independent snapshots; **reinforcement learning (RL)** learns from sequential interaction where today's action changes tomorrow's states and rewards. We formalize this loop as a **Markov Decision Process (MDP)** `(S, A, P, R, γ)`: at each step `t`, the agent observes state `s_t ∈ S`, chooses action `a_t ∈ A`, receives scalar reward `r_t`, and transitions to `s_{t+1}` according to `P(s' | s, a)`. The **Markov property** means the conditional distribution of both the next state `s_{t+1}` and reward `r_t` depends only on `(s_t, a_t)` and is conditionally independent of earlier states and actions.

## Core Rule

Construct a state representation `s` sufficient to determine the conditional distribution of the next state and reward given the action; for uniformly bounded rewards and `0 ≤ γ < 1`, the Bellman optimality operator is a contraction with unique fixed point `V*`.

## Key Steps

1. Specify the exact state space `S`, legal actions `A`, terminal absorbing states (`V(terminal) = 0`), and scalar reward function `R`.
2. Choose discount `γ` to match planning horizon (`γ = 0` is purely myopic; `γ = 0.9` to `0.99` plans many steps ahead).
3. Initialize `V(s) = 0` for all states and iterate the Bellman optimality backup across non-terminal states until `max |V_new − V| < 1e-6`.
4. Compute `Q*(s, a)` from converged `V*` to verify which action maximizes immediate reward plus discounted next-state value.
5. Check for reward hacking: verify that positive step bonuses cannot entice the agent into infinite loops instead of reaching the goal.

## Watch Out

Adding positive per-step shaping rewards (such as `+1` for surviving or approaching a goal) can create an infinite positive-reward loop where the agent circles forever instead of finishing the task. Keep terminal goal bonuses dominating or use negative step costs (`−1`) when shortest-path completion is desired.

## Diagrams

![A feedback loop flowchart between Agent (policy pi) and Environment (MDP P, R): Agent sends Action a_t to Environment, and Environment returns Next state s_{t+1} and Reward r_t back to Agent.](./assets/diagrams/mdps-policies-and-bellman-equations-picture-1.svg)

## Connections

- **Interactive lesson:** [MDPs and the Bellman equation on Quarry School](https://quarry.school/courses/machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/machine-learning/reinforcement-learning-foundations/mdps-policies-and-bellman-equations.md)
- **Next in unit:** [Q-learning and exploration](./q-learning-and-exploration.md)
- **Builds on:** [Framing tasks and data splits](../../machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md) — Reinforcement learning extends problem framing from static labeled pairs to sequential actions and rewards.
- **Comes back in:** [Q-learning and exploration](../../machine-learning/reinforcement-learning-foundations/q-learning-and-exploration.md) — Tabular Q-learning turns the Bellman optimality equation into sample-based TD updates without knowing P.
