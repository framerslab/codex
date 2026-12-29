---
id: 6b99b318-1390-5cd7-8a55-4b47a35b3bd8
slug: next-token-cross-entropy-and-perplexity
title: Next-token cross-entropy and perplexity
summary: 'An autoregressive language model factorizes the joint probability of token sequence `(x_1, ...,
  x_T)` via the chain rule: `P(x_1..T) = prod_t P(x_t | x_1, ..., x_(t-1))`.'
extractiveSummary: 'An autoregressive language model factorizes the joint probability of token sequence
  `(x_1, ..., x_T)` via the chain rule: `P(x_1..T) = prod_t P(x_t | x_1, ..., x_(t-1))`.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - pretraining-objectives-data-and-scaling-laws
tags:
- computing
- distilled-summary
- pretraining-objectives-data-and-scaling-laws
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf
  - transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Next-token cross-entropy and perplexity

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Pretraining objectives, data, and scaling laws on [Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An autoregressive language model factorizes the joint probability of token sequence `(x_1, ..., x_T)` via the chain rule: `P(x_1..T) = prod_t P(x_t | x_1, ..., x_(t-1))`. Under **teacher forcing**, the decoder processes the full ground-truth prefix in one parallel forward pass using a causal mask, emitting vocabulary logits `z_t` of shape `(V,)` at every position `t = 1..T-1` to predict the shifted target `y_t = x_(t+1)`.

## Core Rule

Align input slice `tokens[:-1]` with target slice `tokens[1:]`, mask padding and ignored target indices (`ignore_index = -100`) out of both the loss sum and token denominator, and report bits per byte (`BPB = total_nats / (ln(2) * num_bytes)`) whenever comparing across distinct tokenizers.

## Key Steps

1. Slice each packed sequence into inputs `X = seq[:, :-1]` and targets `Y = seq[:, 1:]` so position `t` of sequence `b` predicts `seq[b, t + 1]`.
2. Cast logits `Z` of shape `(B, T - 1, V)` to FP32 before the vocabulary-axis log-softmax reduction so accumulation uses 23-bit FP32 mantissas rather than 7-bit BF16 mantissas.
3. Subtract `max(Z)` per token row to form `shifted = Z - max(Z)`, compute `log_denom = log(sum(exp(shifted)))`, and subtract `log_denom` from `shifted` (`log_prob = shifted - log_denom`) so no exponential exceeds 1; a very small one may round to 0 without harm.
4. Gather `-log_prob[b, t, Y[b, t]]` across all non-masked target positions of every sequence `b`, divide by the count of active targets `T_active` for mean loss `L`, and compute `PPL = exp(L)`.
5. Start each evaluation text with a beginning-of-sequence token so that its first real token is scored too. Sum total nats across the evaluation corpus, divide by `ln(2)` to obtain bits, and divide by raw UTF-8 byte count for BPB.

## Watch Out

Comparing raw validation perplexity across different tokenizers on the same text is invalid because splitting into more scored tokens lowers perplexity at equal sequence probability `0 < P < 1`, conflating token count with model quality; bits per byte (BPB) divides total sequence NLL by the shared UTF-8 byte count (`NLL_total / (N_bytes * ln(2))`), yielding equal BPB whenever total sequence NLL is equal.

## Diagrams

![Left-to-right flowchart showing Input sequence x_1..x_(T-1) entering Causal Decoder to produce Logits z_1..z_(T-1), paired with Shifted targets x_2..x_T inside Log-Softmax Cross-Entropy to output mean loss L, Perplexity exp(L), and Bits per Byte.](./assets/diagrams/next-token-cross-entropy-and-perplexity-picture-1.svg)

## Connections

- **Interactive lesson:** [Next-token cross-entropy and perplexity on Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md)
- **Next in unit:** [Corpus filtering, deduplication, and data mixes](./corpus-filtering-deduplication-and-data-mixes.md)
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — Because subword tokenizers segment the same raw text into different numbers of scored tokens, per-token validation perplexity depends on the tokenizer and motivates byte-normalized BPB.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Teacher forcing relies on the causal mask so a single parallel forward pass computes next-token logits at all T - 1 positions without attending to future tokens.
- **Comes back in:** [Compute-optimal Chinchilla scaling laws](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws.md) — Chinchilla scaling laws model final pretraining next-token cross-entropy loss L(N, D) as a parametric function of parameter count N and token count D.
- **Comes back in:** [Supervised fine-tuning and chat templates](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md) — Assistant-only SFT reuses next-token cross-entropy with ignore_index = -100 to exclude prompt positions from the loss sum and active-token denominator.
- **Comes back in:** [Reward modeling and PPO RLHF](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf.md) — PPO's per-token KL divergence penalty subtracts reference next-token log-probabilities from actor next-token log-probabilities across each generated response token.
- **Comes back in:** [Sampling, temperature, top-p, and structured decoding](../../transformers-and-llms/inference-kv-cache-quantization-and-long-context/sampling-temperature-top-p-and-structured-decoding.md) — Token sampling starts from the decoder's vocabulary-sized logit vector z over V entries and transforms scaled logits into a next-token probability distribution via softmax.
