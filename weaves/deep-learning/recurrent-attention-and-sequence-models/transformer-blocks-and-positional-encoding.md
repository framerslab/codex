---
id: 40fccb4d-7757-5ef9-909a-84f6bcc4236a
slug: transformer-blocks-and-positional-encoding
title: Transformer blocks and positional encoding
summary: 'Unmasked self-attention and position-wise feed-forward networks treat their input rows symmetrically:
  without positional encodings or a causal mask, permuting the input token rows produces the exact same
  permutation of...'
extractiveSummary: 'Unmasked self-attention and position-wise feed-forward networks treat their input
  rows symmetrically: without positional encodings or a causal mask, permuting the input token rows produces
  the exact same permutation of...'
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
  - deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention
  - deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Transformer blocks and positional encoding

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Recurrent, attention, and sequence models on [Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Unmasked self-attention and position-wise feed-forward networks treat their input rows symmetrically: without positional encodings or a causal mask, permuting the input token rows produces the exact same permutation of output rows (**permutation equivariance**). To inject token order, Transformers add or apply **positional encodings**. **Sinusoidal positional encoding** adds fixed waves `PE(pos, 2i) = sin(pos / 10000^(2i / d_model))` and `PE(pos, 2i+1) = cos(pos / 10000^(2i / d_model))` across dimension pairs `i = 0, ..., d_model/2 - 1` (wavelengths `2 * pi * 10000^(2i / d_model)` spanning a geometric progression from `2 * pi` upward toward, and strictly below, `10000 * 2 * pi`) to token embeddings, where any fixed offset `PE(pos + k)` is a linear rotation of `PE(pos)`. Modern decoder stacks widely use **Rotary Position Embeddings (RoPE)**, which apply a 2D rotation matrix `R(m * theta_i)` to each coordinate pair of `q_m` and `R(n * theta_i)` to each coordinate pair of `k_n` inside attention so that `(R(m * theta) q)^T (R(n * theta) k) = q^T R((n - m) * theta) k`, making the positional contribution to attention scores depend only on relative distance `m - n` alongside the vectors `q` and `k`.

## Core Rule

Use Pre-LN (`x + Sublayer(LN(x))`) with a final LayerNorm before the output head for deep stacks, inject positional information before or inside attention (sinusoidal or RoPE), and pick the layout matching your masking requirement (bidirectional, causal, or cross-conditioned).

## Key Steps

1. Match layout to task first: encoder-only for full-context embeddings, decoder-only for unified prefix-to-continuation generation, or encoder-decoder when source and target sequences use separate vocabularies or lengths.
2. Size the FFN inner dimension before instantiating the block (`d_ff = 4 * d_model` for standard GELU/ReLU FFN); in single-attention encoder-only or decoder-only blocks, FFN weights (`8 * d_model^2`) account for roughly two-thirds of non-embedding block parameters alongside `4 * d_model^2` for attention (whereas encoder-decoder decoder blocks add a second `4 * d_model^2` cross-attention sublayer, making FFN weights roughly half of `16 * d_model^2`).
3. Inside each attention sublayer, after projecting `Q`, `K`, and `V` per head and before computing attention scores, apply RoPE rotations exclusively to projected `Q` and `K` (never to `V`), verifying `dot(R(m) q, R(n) k) == dot(R(m - n) q, k)` in a unit test.
4. Assemble each Pre-LN block as residual updates: `h = x + MHA(LN_1(x))`, plus a cross-attention residual update `h = h + CrossAttn(LN_cross(h), enc_out)` in encoder-decoder decoder blocks, followed by `y = h + FFN(LN_2(h))`.
5. Append one final `LayerNorm` after the last Pre-LN block before multiplying by the vocabulary unembedding matrix.

## Watch Out

In a Pre-LN Transformer stack, omitting the final LayerNorm after the last block passes the accumulated unnormalized sum of all `N` residual branches directly into the output linear head. As depth `N` grows, residual activation variance grows linearly with `N`, skewing initial logit scales and destabilizing cross-entropy gradients.

## Diagrams

![Two side-by-side residual block diagrams: on the left, Pre-LN sends x directly to an addition node while a parallel branch runs LayerNorm then Sublayer into the addition node; on the right, Post-LN sends x and Sublayer(x) into an addition node followed by LayerNorm on the main path.](./assets/diagrams/transformer-blocks-and-positional-encoding-picture-1.svg)

## Connections

- **Interactive lesson:** [Transformer blocks and positional encoding on Quarry School](https://quarry.school/courses/deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/recurrent-attention-and-sequence-models/transformer-blocks-and-positional-encoding.md)
- **Previous in unit:** [Scaled dot-product and multi-head attention](./scaled-dot-product-and-multi-head-attention.md)
- **Builds on:** [Scaled dot-product and multi-head attention](../../deep-learning/recurrent-attention-and-sequence-models/scaled-dot-product-and-multi-head-attention.md) — Using multi-head attention with Q, K, and V projections and causal masking to assemble encoder-only, decoder-only, and encoder-decoder Transformer blocks.
- **Builds on:** [Residual connections and deep vision backbones](../../deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones.md) — Wrapping each Transformer sublayer in an additive identity residual connection (Pre-LN x + Sublayer(LN(x))) to keep an unobstructed identity skip path for gradients.
