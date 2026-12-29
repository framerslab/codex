---
id: f5142567-8d08-5c25-8f02-bbd15629639d
slug: rnns-bptt-and-vanishing-gradients
title: RNNs, BPTT, and vanishing gradients
summary: 'A **Recurrent Neural Network (RNN)** processes an ordered sequence `x_1, ..., x_T` by maintaining
  a hidden state vector `h_t` that updates at each step using the same shared weight matrices: `h_t =
  tanh(x_t W_xh +...'
extractiveSummary: 'A **Recurrent Neural Network (RNN)** processes an ordered sequence `x_1, ..., x_T`
  by maintaining a hidden state vector `h_t` that updates at each step using the same shared weight matrices:
  `h_t = tanh(x_t W_xh +...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - recurrent-attention-and-sequence-models
tags:
- computing
- deep-learning
- distilled-summary
- quarry-school
- recurrent-attention-and-sequence-models
relationships:
  prerequisites: &id001
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  - deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# RNNs, BPTT, and vanishing gradients

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Recurrent, attention, and sequence models on [Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **Recurrent Neural Network (RNN)** processes an ordered sequence `x_1, ..., x_T` by maintaining a hidden state vector `h_t` that updates at each step using the same shared weight matrices: `h_t = tanh(x_t W_xh + h_(t-1) W_hh + b)` and output `y_t = h_t W_hy + c`. Unrolling this recurrence across `T` time steps turns the loop into a directed acyclic computational graph of depth `T` where `W_xh` and `W_hh` are reused at every node.

## Core Rule

Bound recurrent step size with global L2 gradient clipping (`||g||_2 <= theta`), monitor gradient norms alongside loss, and detach hidden states at chunk boundaries when using truncated BPTT.

## Key Steps

1. Check tensor dimensions across the recurrence: `x_t` of shape `(B, d_in)` and `h_(t-1)` of shape `(B, H)` map through `W_xh` `(d_in, H)` and `W_hh` `(H, H)` to `h_t` `(B, H)`.
2. Unroll the forward loop for `K` steps and retain hidden activations `h_1..h_K` for the backward pass.
3. Compute gradients via reverse-mode autodiff across the `K`-step graph, summing contributions into shared `W_xh` and `W_hh`.
4. Compute the global L2 norm across all parameter gradients and scale every gradient tensor by `theta / ||g||_2` whenever `||g||_2 > theta`.
5. Detach the final hidden state (`h_K.detach()`) before passing it as the initial state of the next truncated BPTT window.

## Watch Out

When implementing truncated BPTT across sequential mini-batches, carrying `h_K` into the next chunk without calling `.detach()` leaves the entire previous autograd graph attached. Each step then backpropagates all the way back to step 0, causing memory usage and step latency to grow monotonically until an out-of-memory crash.

## Diagrams

![A left-to-right diagram showing initial state h_0 feeding cell h_1 with input x_1, then h_2 with x_2, then h_3 with x_3, each sharing recurrent weight W_hh and emitting outputs y_1, y_2, y_3.](./assets/diagrams/rnns-bptt-and-vanishing-gradients-picture-1.svg)

## Connections

- **Interactive lesson:** [RNNs, BPTT, and vanishing gradients on Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients.md)
- **Next in unit:** [LSTMs, GRUs, and gated memory](./lstms-grus-and-gated-memory.md)
- **Builds on:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Applying reverse-mode differentiation and summing local gradient contributions across every time step where a shared weight matrix fans out in an unrolled computation graph.
- **Builds on:** [Learning rate schedules and gradient clipping](../../deep-learning/optimization-regularization-and-normalization/learning-rate-schedules-and-gradient-clipping.md) — Applying global L2 gradient clipping (rescaling g by theta / ||g||_2 when ||g||_2 > theta) to cap exploding recurrent gradients without changing direction.
- **Comes back in:** [LSTMs, GRUs, and gated memory](../../deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory.md) — Applying BPTT step-Jacobian analysis to the LSTM cell-state lane: unlike the plain RNN step Jacobian diag(1 - tanh^2(a_j)) W_hh^T, the direct derivative dc_t / dc_(t-1) along that lane is the elementwise forget gate f_t, bypassing dense matrix multiplication on that direct path.
