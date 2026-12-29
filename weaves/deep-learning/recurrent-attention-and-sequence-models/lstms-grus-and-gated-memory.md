---
id: 93dc198e-1c0e-52c5-a399-56fb154f2be8
slug: lstms-grus-and-gated-memory
title: LSTMs, GRUs, and gated memory
summary: 'A **Long Short-Term Memory (LSTM)** cell splits recurrent state into a short-term hidden vector
  `h_t` and a dedicated **cell state** `c_t`, controlled by three sigmoid gates in `(0, 1)` and one `tanh`
  candidate: input...'
extractiveSummary: 'A **Long Short-Term Memory (LSTM)** cell splits recurrent state into a short-term
  hidden vector `h_t` and a dedicated **cell state** `c_t`, controlled by three sigmoid gates in `(0,
  1)` and one `tanh` candidate: input...'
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
  - deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# LSTMs, GRUs, and gated memory

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Recurrent, attention, and sequence models on [Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **Long Short-Term Memory (LSTM)** cell splits recurrent state into a short-term hidden vector `h_t` and a dedicated **cell state** `c_t`, controlled by three sigmoid gates in `(0, 1)` and one `tanh` candidate: input gate `i_t = sigmoid(x_t W_xi + h_(t-1) W_hi + b_i)`, forget gate `f_t = sigmoid(x_t W_xf + h_(t-1) W_hf + b_f)`, output gate `o_t = sigmoid(x_t W_xo + h_(t-1) W_ho + b_o)`, and candidate `g_t = tanh(x_t W_xg + h_(t-1) W_hg + b_g)`. The cell state updates elementwise as `c_t = f_t * c_(t-1) + i_t * g_t`, and the exposed hidden state is `h_t = o_t * tanh(c_t)`. Because `c_t` adds `i_t * g_t` onto `f_t * c_(t-1)` without passing `c_(t-1)` through another dense matrix multiply, the direct partial derivative `dc_t / dc_(t-1)` equals `f_t` elementwise.

## Core Rule

Initialize LSTM forget-gate bias `b_f` positive (commonly `1` to `2`) to favor retention at initialization (with zero input and recurrent contributions, `b_f = 1` gives `sigmoid(1) ~= 0.731` and `b_f = 2` gives `sigmoid(2) ~= 0.881`), reserve bidirectional layers for offline encoding where future tokens are available, and add attention rather than relying on one final hidden vector for long source sequences.

## Key Steps

1. Count parameter cost before choosing width `H`: an LSTM layer uses `4 * ((d_in + H) * H + H)` weights and biases (4 affine projections: 3 gates plus 1 candidate), whereas a GRU uses `3 * ((d_in + H) * H + H)` (3 affine projections: 2 gates plus 1 candidate).
2. Initialize the forget-gate bias slice `b_f` to `1` so that when input and recurrent contributions sum to zero, `sigmoid(1) ~= 0.731` favors retention across early steps.
3. Pack the four LSTM affine projections (`i, f, o, g`) into one matrix multiply of width `4 * H` (`[x_t, h_(t-1)] @ W + b`), then slice into four `(B, H)` tensors.
4. Use bidirectional wrapping only on encoders with full-sequence visibility; keep autoregressive decoders strictly unidirectional.
5. When implementing seq2seq, feed ground-truth previous tokens during training (**teacher forcing**) and verify inference decoding against the model's own generated tokens.

## Watch Out

Placing a bidirectional LSTM or GRU inside a causal language model or decoder leaks future target tokens directly into earlier positions through the backward pass. Validation perplexity then drops artificially during teacher-forced evaluation while autoregressive generation collapses because future tokens do not exist at inference time.

## Diagrams

![A left-to-right diagram of an LSTM cell: c_(t-1) passes through multiply-by-f_t and add-(i_t * g_t) along the top lane to produce c_t, while inputs x_t and h_(t-1) feed gates f_t, i_t, g_t, and o_t, and tanh(c_t) multiplied by o_t yields h_t.](./assets/diagrams/lstms-grus-and-gated-memory-picture-1.svg)

## Connections

- **Interactive lesson:** [LSTMs, GRUs, and gated memory on Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/lstms-grus-and-gated-memory.md)
- **Previous in unit:** [RNNs, BPTT, and vanishing gradients](./rnns-bptt-and-vanishing-gradients.md)
- **Next in unit:** [Scaled dot-product and multi-head attention](./scaled-dot-product-and-multi-head-attention.md)
- **Builds on:** [RNNs, BPTT, and vanishing gradients](../../deep-learning/recurrent-attention-and-sequence-models/rnns-bptt-and-vanishing-gradients.md) — Applying BPTT step-Jacobian analysis to the LSTM cell-state lane: unlike the plain RNN step Jacobian diag(1 - tanh^2(a_j)) W_hh^T, the direct derivative dc_t / dc_(t-1) along that lane is the elementwise forget gate f_t, bypassing dense matrix multiplication on that direct path.
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Using sigmoid outputs in (0, 1) as multiplicative gates and tanh outputs in (-1, 1) as candidate state values inside an LSTM cell.
