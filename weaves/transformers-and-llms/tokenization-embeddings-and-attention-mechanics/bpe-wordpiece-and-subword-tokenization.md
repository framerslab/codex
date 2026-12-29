---
id: 4cdf6a53-9a4d-517d-8790-fb0e03937eea
slug: bpe-wordpiece-and-subword-tokenization
title: BPE, WordPiece, and subword tokenization
summary: Language models operate on integer sequences rather than raw strings.
extractiveSummary: Language models operate on integer sequences rather than raw strings.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - tokenization-embeddings-and-attention-mechanics
tags:
- computing
- distilled-summary
- quarry-school
- tokenization-embeddings-and-attention-mechanics
- transformers-and-llms
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams
  - transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# BPE, WordPiece, and subword tokenization

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Tokenization, embeddings, and attention mechanics on [Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Language models operate on integer sequences rather than raw strings. Character vocabularies keep the table small while producing long sequences; whole-word vocabularies shorten sequences while leaving unseen words out-of-vocabulary. **Subword tokenization** balances sequence length and vocabulary size `V` (often 32,000 to 256,000 entries) by keeping common words intact and splitting rare strings into reusable pieces.

## Core Rule

Freeze the trained tokenizer: keep its vocabulary, segmentation rules or scores (for example BPE merge tables or Unigram piece scores), and special-token IDs (`<bos>`, `<eos>`, role delimiters) the same from pretraining to inference, and budget `V * d_model` parameters for each untied embedding table.

## Key Steps

1. Cut out reserved control markers such as `<bos>` first, so that each stays one token. Normalize the text between them if your design calls for it (for example with NFKC), and apply a regex pre-tokenizer that bounds merges at whitespace, punctuation, and digit runs. A byte-level tokenizer then encodes each resulting piece as UTF-8 bytes.
2. Give the control markers fixed IDs outside the merge loop, so that training never merges them with ordinary text.
3. Count adjacent symbol pair frequencies across the training corpus, replace occurrences of the highest-frequency pair `(a, b)` with merged symbol `ab`, record `(a, b) -> ab` in an ordered merge table, and recount pairs iteratively until reaching vocabulary size `V`.
4. Measure the tokenizer's fertility (average tokens per word) and its bytes per token across English, non-Latin scripts, and source code before locking `V`.
5. Apply the frozen merge table (or segmentation model) to split input text into subword pieces, map each piece to its integer vocabulary ID in `0..V-1`, and index embedding matrix `E` of shape `(V, d_model)` with those IDs to produce input matrix `X` of shape `(T, d_model)`.

## Watch Out

Applying BPE without digit-splitting or whitespace regex rules can merge multi-digit numbers (`202` + `6` vs `20` + `26`) inconsistently and learn tokens that run across word boundaries (`'of the '`). Do not switch or edit the tokenizer after pretraining: new text has to be split and numbered as the pretraining text was, and each row of `E` belongs to one token of that vocabulary.

## Diagrams

![Left-to-right flowchart from UTF-8 text to Pre-tokenize, BPE or Unigram segmentation, Token IDs t_1..t_T, and Embedding matrix E of shape V by d_model yielding X of shape T by d_model.](./assets/diagrams/bpe-wordpiece-and-subword-tokenization-picture-1.svg)

## Connections

- **Interactive lesson:** [BPE, WordPiece, and subword tokenization on Quarry School](https://quarry.school/courses/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md)
- **Next in unit:** [Causal self-attention and multi-head projections](./causal-self-attention-and-multi-head-projections.md)
- **Comes back in:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — Self-attention takes the (T, d_model) token representation matrix produced by subword tokenization and embedding table lookup as its input X for Q, K, and V projections.
- **Comes back in:** [Pre-LN, RMSNorm, SwiGLU, and residual streams](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/pre-ln-rmsnorm-swiglu-and-residual-streams.md) — The final RMSNorm normalizes the residual stream directly before the output unembedding projection W_U maps hidden states to vocabulary logits.
- **Comes back in:** [Multimodal LLMs, vision encoders, and tool tokens](../../transformers-and-llms/modern-decoder-architectures-and-moe/multimodal-llms-vision-encoders-and-tool-tokens.md) — Many tool-calling protocols reserve dedicated control delimiters (such as `<tool_call>`) that the tokenizer registers as atomic special tokens excluded from BPE merges, and the model uses each ID to look up its row in the embedding matrix `E` of shape `(V, d_model)`.
- **Comes back in:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — Because subword tokenizers segment the same raw text into different numbers of scored tokens, per-token validation perplexity depends on the tokenizer and motivates byte-normalized BPB.
- **Comes back in:** [Corpus filtering, deduplication, and data mixes](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes.md) — Pretraining data pipelines tokenize filtered documents and separate packed sequences with reserved <eos> special tokens.
- **Comes back in:** [Supervised fine-tuning and chat templates](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md) — Chat templates rely on reserved role and turn-boundary tokens, which the tokenizer keeps whole under fixed IDs outside its merge rules, and each new ID needs its own row in the embedding matrix.
