---
id: ffe8c4f5-38c0-55b7-87ca-e25eb292b07c
slug: how-llms-tokenize-and-generate
title: Tokenization, context, and sampling
summary: An **autoregressive language model** generates text one subword **token** at a time by predicting
  a probability distribution over its vocabulary from all prior tokens in its **context window**.
extractiveSummary: An **autoregressive language model** generates text one subword **token** at a time
  by predicting a probability distribution over its vocabulary from all prior tokens in its **context
  window**.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - models-and-prompting
tags:
- ai-engineering
- computing
- distilled-summary
- models-and-prompting
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/models-and-prompting/system-prompts-and-delimiters
  - ai-engineering/models-and-prompting/structured-outputs-and-validation
  - ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity
  - ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals
  - ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Tokenization, context, and sampling

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Foundation models and prompting on [Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/how-llms-tokenize-and-generate/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An **autoregressive language model** generates text one subword **token** at a time by predicting a probability distribution over its vocabulary from all prior tokens in its **context window**. How text maps to tokens and how the next token is picked affect latency, billing, truncation, and how repeatable the output is.

## Core Rule

Budget `input_tokens + max_output_tokens <= context_window`, counted with the model's real tokenizer. Where the model accepts a temperature, set it low (`0` to `0.2`) for factual extraction and classification. Adjust temperature or top-p, not both at once.

## Key Steps

1. Count tokens for system instructions, retrieved context, and user input with the target model's tokenizer rather than guessing by word count.
2. Set an explicit `max_output_tokens` ceiling inside the remaining context window to cap generated token length per call.
3. Where the model accepts a temperature, set it near `0` for extraction, classification, and tool calls, and raise it (for example to `0.7`) when diverse drafts are wanted.
4. Record model version, temperature, top-p, and seed in request logs so a later run can use the same settings when you investigate a regression.
5. Before a label's logprob decides when to use a fallback, compare logprobs with actual correctness on labeled examples and choose the threshold there. A high logprob can belong to a wrong label.

## Watch Out

Estimating context usage with a fixed rule like "one word equals one token" fails on long numbers, runs of white space, and languages other than English: in one textbook example, 16 Spanish words took 33 tokens. Count tokens with the target model's tokenizer before truncating or packing context.

## Diagrams

![Illustrative grouped bar chart comparing softmax next-token probabilities computed from fixed logits for four candidate tokens (Paris, Lyon, Nice, Rome) at T=0.2 versus T=1.2. At T=0.2, Paris takes 88 percent while Lyon, Nice, and Rome take 7, 3, and 2 percent. At T=1.2, taking the sixth root of each probability and renormalizing spreads mass to 36.3, 23.8, 20.7, and 19.3 percent.](./assets/diagrams/how-llms-tokenize-and-generate-picture-1.svg)

## Connections

- **Interactive lesson:** [Tokenization, context, and sampling on Quarry School](https://quarry.school/courses/ai-engineering/models-and-prompting/how-llms-tokenize-and-generate/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md)
- **Next in unit:** [System prompts and delimiters](./system-prompts-and-delimiters.md)
- **Builds on:** [Draw repeatable random numbers](../../programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md) — Passing a random seed makes sampled tokens more stable from run to run, as seeding a random generator makes its draws repeat.
- **Comes back in:** [System prompts and delimiters](../../ai-engineering/models-and-prompting/system-prompts-and-delimiters.md) — When a request outgrows its token budget, older conversation messages are dropped before the system message.
- **Comes back in:** [Structured outputs and JSON schemas](../../ai-engineering/models-and-prompting/structured-outputs-and-validation.md) — Grammar-constrained decoding is paired with a low temperature where the model accepts one.
- **Comes back in:** [Embeddings and cosine similarity](../../ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity.md) — Each passage's length in tokens is checked against the embedding model's input limit before encoding.
- **Comes back in:** [Agent loops, state, and approvals](../../ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals.md) — Tool output added at each turn can fill the context window unless older parts are summarized or pruned.
- **Comes back in:** [Latency, caching, and routing](../../ai-engineering/safety-operations-and-ux/latency-caching-and-model-routing.md) — Output tokens cost more than input tokens and set the decode time, so the reply gets a token cap.
