---
id: bc3319e3-a445-5632-84c9-d90b1e768a00
slug: multimodal-llms-vision-encoders-and-tool-tokens
title: Multimodal LLMs, vision encoders, and tool tokens
summary: Vision-language models built on a decoder-only LLM usually project an image into vectors of the
  decoder's own width, `d_model`, and place them in one token sequence with the text; structured tool
  calls and their...
extractiveSummary: Vision-language models built on a decoder-only LLM usually project an image into vectors
  of the decoder's own width, `d_model`, and place them in one token sequence with the text; structured
  tool calls and their...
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
  - transformers-and-llms/modern-decoder-architectures-and-moe/sparse-mixture-of-experts-and-routing
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  - transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Multimodal LLMs, vision encoders, and tool tokens

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Modern decoder architectures and Mixture of Experts on [Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Vision-language models built on a decoder-only LLM usually project an image into vectors of the decoder's own width, `d_model`, and place them in one token sequence with the text; structured tool calls and their results enter the sequence as text tokens. A **Vision Transformer (ViT)** splits a preprocessed RGB image of resolution `(H, W, C)` (with `H` and `W` divisible by `P`) into `N_p = (H / P) * (W / P)` non-overlapping square patches of size `P x P`, flattens each patch into a vector of length `P^2 * C`, and applies a linear **patch embedding** plus learned position embeddings before running bidirectional self-attention across all patches.

## Core Rule

Count visual tokens from the actual patch grid `(H_grid, W_grid)` after image preprocessing (`(H / P) * (W / P)` when `H` and `W` are divisible by `P`; non-overlapping stride-`s` spatial pooling or pixel unshuffle yields `N_p / s^2` tokens when both grid dimensions are divisible by `s`, giving one quarter for `2 x 2` on even grid dimensions) before concatenating into the context window, and keep the model's own delimiter protocol: where it defines atomic special tokens for images and tools, keep their trained IDs and exclude them from BPE merges.

## Key Steps

1. Resize or tile the input image into resolutions divisible by patch size `P` (such as `P = 14` or `16`) and count total visual tokens `N_p` across all tiles.
2. Encode patches with the vision encoder to obtain `(N_p, d_vis)` features and optionally apply non-overlapping stride-2 `2 x 2` spatial pooling or pixel unshuffle (when both patch-grid dimensions are even) to yield one quarter as many visual tokens.
3. Project the visual feature tensor (shape `(N_vis, d_vis)` without pixel unshuffle, or `(N_vis, s^2 * d_vis)` such as `(N_vis, 4 * d_vis)` after `2 x 2` pixel unshuffle) through the trained connector into the decoder's residual width `d_llm`: an MLP projector preserves the token count `(N_vis, d_llm)`, whereas a Perceiver/Q-Former resampler outputs a fixed count `(M, d_llm)` set by its `M` learned queries.
4. Splice projected visual rows into the decoder sequence: when starting from a text embedding tensor containing `k` single-token `<image>` placeholders and replacing each placeholder with its `N_(vis,j)` projected visual rows, total sequence length becomes `T_text - k + sum_j N_(vis,j)` (or `T_text - 1 + N_vis` for a single image); when concatenating separate text, projected visual, and tool embedding blocks directly without placeholder slots, total sequence length equals the sum of the block lengths.
5. Configure the inference runtime with the model's protocol-specific tool-call parser or stop token IDs so returned tool payloads are formatted, tokenized, and fed through the decoder before resuming generation.

## Watch Out

Downscaling dense document or chart screenshots to a single `224 x 224` tile can lose the small text the model has to read, while splitting high-resolution images into many unpooled tiles without budgeting `N_vis` can use up the model's context window and KV cache.

## Diagrams

![Flowchart showing Image going through Patch Split, Vision Encoder, and MLP Projector to visual embeddings, while Text and Tool tokens pass through Embedding Table E; both concatenate into one Interleaved Sequence entering the Causal LLM Decoder.](./assets/diagrams/multimodal-llms-vision-encoders-and-tool-tokens-picture-1.svg)

## Connections

- **Interactive lesson:** [Multimodal LLMs, vision encoders, and tool tokens on Quarry School](https://quarry.school/courses/transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens.md)
- **Previous in unit:** [Sparse Mixture of Experts and routing](./sparse-mixture-of-experts-and-routing.md)
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — Many tool-calling protocols reserve dedicated control delimiters (such as `<tool_call>`) that the tokenizer registers as atomic special tokens excluded from BPE merges, and the model uses each ID to look up its row in the embedding matrix `E` of shape `(V, d_model)`.
- **Builds on:** [Encoder-decoder vs decoder-only designs](../../transformers-and-llms/modern-decoder-architectures-and-moe/encoder-decoder-vs-decoder-only-designs.md) — Vision-language models splice projected visual embeddings into the causal decoder-only token stream so text and visual tokens pass through the same causal layers and shared KV cache.
