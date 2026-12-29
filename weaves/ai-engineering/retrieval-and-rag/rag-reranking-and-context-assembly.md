---
id: b93f588f-3fa7-5e9b-864e-735f47e50350
slug: rag-reranking-and-context-assembly
title: RAG reranking and context assembly
summary: '**Retrieval-Augmented Generation (RAG)** grounds model answers in external documents fetched
  at query time rather than on the model''s weights alone.'
extractiveSummary: '**Retrieval-Augmented Generation (RAG)** grounds model answers in external documents
  fetched at query time rather than on the model''s weights alone.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - retrieval-and-rag
tags:
- ai-engineering
- computing
- distilled-summary
- quarry-school
- retrieval-and-rag
relationships:
  prerequisites: &id001
  - ai-engineering/retrieval-and-rag/chunking-and-hybrid-search
  - ai-engineering/models-and-prompting/system-prompts-and-delimiters
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks
  - ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag
  - ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# RAG reranking and context assembly

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Retrieval and RAG pipelines on [Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Retrieval-Augmented Generation (RAG)** grounds model answers in external documents fetched at query time rather than on the model's weights alone. A common pipeline retrieves broadly, scores the results again with **cross-encoder reranking**, and packs passages without duplicates into a fixed prompt token budget.

## Core Rule

Retrieve broadly (top 20 to 50), rerank with a cross-encoder, and drop chunks below a relevance cutoff set on your own test queries. Remove duplicates, then take complete chunks in rank order while they fit the token budget, wrappers included. Put the top ranks at the edges and label each chunk with its ID.

## Key Steps

1. Fetch a high-recall candidate pool (20 to 50 chunks) from hybrid search before invoking the reranker.
2. Score every `(query, chunk)` pair with a cross-encoder reranker and sort candidates by relevance score descending.
3. Drop candidates whose score falls below a calibrated relevance floor. When none is left, return the abstention message from application code: a model given an empty context can still invent an answer.
4. Remove near-identical chunks, then select complete chunks in rank order, counting each one with its delimiters and metadata against the prompt token budget. Skip a chunk that does not fit and check the smaller ones after it.
5. Order the selected chunks with the highest ranks at the edges (rank 1 first, rank 2 last, the others between them), and wrap each chunk with its `chunk_id`, document title, and update timestamp inside delimited blocks.

## Watch Out

Running a cross-encoder directly over the entire 100,000-chunk corpus can take minutes per query because a cross-encoder has to read every query-chunk pair after the query arrives. Keep bi-encoder plus BM25 as the fast first stage, and rerank the top 20 to 50 candidates.

## Diagrams

![Illustrative grouped bar chart comparing sample Recall@5 and Prec@5 percentages across four stages: BM25 (62 and 41), Vector (68 and 48), Hybrid (82 and 59), and Rerank (91 and 68).](./assets/diagrams/rag-reranking-and-context-assembly-picture-1.svg)

## Connections

- **Interactive lesson:** [RAG reranking and context assembly on Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md)
- **Previous in unit:** [Chunking and BM25 hybrid search](./chunking-and-hybrid-search.md)
- **Next in unit:** [Citations and groundedness checks](./citations-and-faithfulness-checks.md)
- **Builds on:** [Chunking and BM25 hybrid search](../../ai-engineering/retrieval-and-rag/chunking-and-hybrid-search.md) — A cross-encoder reranks the top 20 to 50 candidate chunks that hybrid retrieval gathers into a smaller shortlist.
- **Builds on:** [System prompts and delimiters](../../ai-engineering/models-and-prompting/system-prompts-and-delimiters.md) — Each selected chunk goes into the prompt inside delimited blocks that carry its chunk ID.
- **Comes back in:** [Citations and groundedness checks](../../ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks.md) — A cited ID counts only when its chunk was packed into the final prompt; a chunk skipped during packing does not.
- **Comes back in:** [Multimodal models and visual RAG](../../ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag.md) — Visual RAG passes only top reranked page images into a vision-language model to stay within visual token budgets.
- **Comes back in:** [Prompting, RAG, and fine-tuning](../../ai-engineering/evaluation-and-adaptation/prompting-rag-and-fine-tuning.md) — Missing or changing facts are fixed by better RAG retrieval or a live lookup, with no retraining.
