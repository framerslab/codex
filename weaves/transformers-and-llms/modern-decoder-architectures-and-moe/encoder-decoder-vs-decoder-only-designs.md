---
id: 82abf5ba-ae57-5303-a618-4d232eac05a7
slug: encoder-decoder-vs-decoder-only-designs
title: Encoder-decoder vs decoder-only designs
summary: Transformer model families share the same core attention and FFN primitives while differing in
  which tokens may attend to which others.
extractiveSummary: Transformer model families share the same core attention and FFN primitives while differing
  in which tokens may attend to which others.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - modern-decoder-architectures-and-moe
tags:
- computing
- distilled-summary
- modern-decoder-architectures-and-moe
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/modern-decoder-architectures-and-moe/mqa-gqa-and-flash-attention-memory
  - transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Encoder-decoder vs decoder-only designs

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Modern decoder architectures and Mixture of Experts on [Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Transformer model families share the same core attention and FFN primitives while differing in which tokens may attend to which others. **Encoder-only** models (such as BERT) apply a full bidirectional mask (`T^2` visible pairs) and train on masked language modeling over selected token positions (replacing most with `[MASK]`, some with a random token, and leaving some unchanged), producing contextual representations for classification, retrieval, and tagging.

## Core Rule

Match the attention mask and stack topology to the task interface: use bidirectional self-attention for fixed-input encoding, cross-attention `(T x S)` when source and target live in distinct spaces, and a single causal decoder stack for general autoregressive completion and uniform KV-cache reuse across multi-turn prompts.

## Key Steps

1. Inspect whether every input position needs bidirectional access to later input positions (encoder or prefix-LM) or strict left-to-right causality (decoder-only).
2. Construct the `(T, T)` visibility matrix: all ones for encoder-only, lower triangle for decoder-only, or upper-left `p x p` ones plus lower triangle for Prefix-LM. In a left-padded row, start the `p x p` block after the padding.
3. In an encoder-decoder cross-attention layer, verify `Q` carries target length `T` while `K` and `V` carry source length `S`, producing attention weights of shape `(h, T, S)`.
4. For causal decoder-only self-attention (and for the generated positions after the prefix of a Prefix-LM), combine padding masks (setting `pad` key columns to `-inf` and valid keys to `0`) with the causal lower-triangular mask (`j > i` set to `-inf`, `j <= i` set to `0`) by adding both additive `0 / -inf` masks to the scaled scores before `softmax` so both padded and future positions receive zero weight in every row with a visible key; for encoder-only self-attention and the `p x p` prefix block of a Prefix-LM, apply only the padding mask so bidirectional visibility stays intact.
5. Account for parameter allocation: a matched-depth encoder-decoder splits total weights across encoder self-attention, decoder self-attention, and cross-attention, whereas a decoder-only model devotes all layers to one causal stack.

## Watch Out

Re-running a Prefix-LM bidirectional prefix mask across new turns in a multi-turn conversation invalidates the cached keys and values of earlier tokens because later prefix tokens become visible to earlier positions, forcing full prompt recomputation instead of incremental KV-cache reuse.

## Diagrams

![Flowchart with two separate groups. Encoder-Decoder: Source 1..S feeds Bidirectional Encoder and Target 1..T feeds Causal Self-Attn; both feed Cross-Attn K,V from Enc, which gives Next target logits. Decoder-Only: Prompt + Target feeds Single Causal Stack, which gives Next token logits.](./assets/diagrams/encoder-decoder-vs-decoder-only-designs-picture-1.svg)

## Connections

- **Interactive lesson:** [Encoder-decoder vs decoder-only designs on Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs.md)
- **Next in unit:** [MQA, GQA, and FlashAttention memory](./mqa-gqa-and-flash-attention-memory.md)
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Decoder-only and encoder-decoder stacks apply the additive `0 / -inf` causal mask (`-inf` for `j > i`) to scaled decoder self-attention scores before softmax; this lesson extends that additive masking technique to combine with a padding mask in a batch.
- **Comes back in:** [Multimodal LLMs, vision encoders, and tool tokens](../../transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens.md) — Vision-language models splice projected visual embeddings into the causal decoder-only token stream so text and visual tokens pass through the same causal layers and shared KV cache.
