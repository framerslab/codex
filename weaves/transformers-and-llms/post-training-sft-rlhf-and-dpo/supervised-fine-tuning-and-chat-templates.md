---
id: 55e406e6-22ad-56a8-84f9-b0c41eb10aa9
slug: supervised-fine-tuning-and-chat-templates
title: Supervised fine-tuning and chat templates
summary: 'A base language model trained on raw text predicts document continuations rather than conversational
  replies: given a question, it may append more questions of the same kind instead of an answer.'
extractiveSummary: 'A base language model trained on raw text predicts document continuations rather than
  conversational replies: given a question, it may append more questions of the same kind instead of an
  answer.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - post-training-sft-rlhf-and-dpo
tags:
- computing
- distilled-summary
- post-training-sft-rlhf-and-dpo
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Supervised fine-tuning and chat templates

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Post-training: SFT, RLHF, DPO, and reasoning on [Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A base language model trained on raw text predicts document continuations rather than conversational replies: given a question, it may append more questions of the same kind instead of an answer. **Supervised fine-tuning (SFT)** adapts that base model on curated `(prompt, response)` dialogues using the same autoregressive cross-entropy objective, formatted through a **chat template** that inserts explicit role headers and boundary special tokens (such as `<|im_start|>user`, `<|im_end|>`, and `<|im_start|>assistant`).

## Core Rule

Serialize SFT training and inference turns through the same chat template. With assistant-only loss masking, set prompt targets to `-100` and average next-token cross-entropy over the reply and its turn-ending token, `L = -(1 / |A|) * sum over t in A of log P(x_t | x_(1..t-1))`. Use a block-diagonal causal mask when packing independent dialogues.

## Key Steps

1. Register reserved role and turn-boundary tokens in the tokenizer, resize the model's embedding table if that adds new IDs, and verify round-trip encoding before running SFT.
2. Audit SFT examples for contradictory styles, truncated answers, and duplicated boilerplate, prioritizing diverse high-signal instruction formats over sheer sample count.
3. When applying assistant-only loss masking, construct `labels` as a copy of `input_ids` and overwrite system, user, and assistant-header positions with `-100`, keeping the assistant body and final `<|im_end|>` token active.
4. Fill each fixed-length block with whole conversations until the next one would not fit, and record where each one starts. Build the block-diagonal mask, and the position reset if your encoding needs one, from those starts. If prompt targets stay unmasked, leave the first token of each later conversation out of the loss, so that the one before is not trained to predict it.
5. Inspect decoded sample batches after tokenization and masking to verify that active labels align one-to-one with intended assistant tokens.

## Watch Out

Masking out the assistant's closing end-of-turn special token (`<|im_end|>` or `[EOS]`) along with padding removes every target that asks the model to stop at the end of a reply, so the fine-tuned model often runs on past the end of its reply. Serving with a chat template that turns a conversation into other tokens than training did can also make the model perform worse.

## Diagrams

![A left-to-right linear flowchart showing multi-turn dialogue passing to chat-template tokens, then prompt-label masking, and then assistant-only cross-entropy loss.](./assets/diagrams/supervised-fine-tuning-and-chat-templates-picture-1.svg)

## Connections

- **Interactive lesson:** [Supervised fine-tuning and chat templates on Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md)
- **Next in unit:** [Reward modeling and PPO RLHF](./reward-modeling-and-ppo-rlhf.md)
- **Builds on:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — Assistant-only SFT reuses next-token cross-entropy with ignore_index = -100 to exclude prompt positions from the loss sum and active-token denominator.
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — Chat templates rely on reserved role and turn-boundary tokens, which the tokenizer keeps whole under fixed IDs outside its merge rules, and each new ID needs its own row in the embedding matrix.
- **Comes back in:** [Reward modeling and PPO RLHF](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf.md) — The reward model locates the chat template's closing end-of-turn token and reads its final hidden vector to score the assistant completion.
- **Comes back in:** [Direct Preference Optimization and GRPO](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo.md) — DPO evaluates its frozen reference policy from the SFT checkpoint and sums sequence log-probabilities strictly over assistant response tokens, matching assistant-only SFT masking.
