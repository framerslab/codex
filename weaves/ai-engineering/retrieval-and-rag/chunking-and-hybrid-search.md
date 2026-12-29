---
id: 5f7e0708-c2b5-53de-80f4-eef4a4ec52be
slug: chunking-and-hybrid-search
title: Chunking and BM25 hybrid search
summary: '**Structure-aware chunking** splits documents along headings, paragraphs, code blocks, or table
  boundaries with modest overlap and preserved metadata, so that chunks follow the document''s own sections
  instead of fixed...'
extractiveSummary: '**Structure-aware chunking** splits documents along headings, paragraphs, code blocks,
  or table boundaries with modest overlap and preserved metadata, so that chunks follow the document''s
  own sections instead of fixed...'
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
  - ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly
  - ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Chunking and BM25 hybrid search

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Retrieval and RAG pipelines on [Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/chunking-and-hybrid-search/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/chunking-and-hybrid-search.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Structure-aware chunking** splits documents along headings, paragraphs, code blocks, or table boundaries with modest overlap and preserved metadata, so that chunks follow the document's own sections instead of fixed character slices. **Hybrid search** runs both **BM25** lexical scoring and dense vector similarity, then merges their ranked lists, often with **Reciprocal Rank Fusion (RRF)**.

## Core Rule

Split documents on structural boundaries (headings, paragraphs, tables) and attach the title and heading to each chunk. Run both BM25 and dense retrieval. Merge the rankings with Reciprocal Rank Fusion, `sum(1 / (k + rank))`, for example with `k = 60`.

## Key Steps

1. Parse source files by structure (markdown headings, HTML sections, PDF layout blocks) rather than by a fixed character count.
2. Start with coherent chunks (for example 256 to 512 tokens with 10 to 15 percent overlap), and tune both numbers on your own queries.
3. Prepend document title and section breadcrumb text into each chunk and store `doc_id`, `chunk_id`, and `section` in metadata.
4. Query both a BM25 inverted index and a dense vector index for a combined pool of 20 to 50 chunks. Check that text analysis keeps error codes and part numbers as one term, both in the BM25 index and in the query.
5. For each chunk ID, add `1 / (60 + rank)` for every list that holds it, with ranks counted from 1; a list without it adds nothing. Sort by the total, highest first.

## Watch Out

Adding raw BM25 scores directly to cosine similarity scores can break the ranking because BM25 has no upper limit while cosine values cap at 1, so a high BM25 score can drown out the vector hits. Use Reciprocal Rank Fusion or calibrated score normalization instead.

## Diagrams

![Left-to-right flowchart: User query branches to BM25 lexical and Vector search; both flow into RRF fusion, which outputs Top-k chunks.](./assets/diagrams/chunking-and-hybrid-search-picture-1.svg)

## Connections

- **Interactive lesson:** [Chunking and BM25 hybrid search on Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/chunking-and-hybrid-search/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/chunking-and-hybrid-search.md)
- **Previous in unit:** [Embeddings and cosine similarity](./embeddings-and-cosine-similarity.md)
- **Next in unit:** [RAG reranking and context assembly](./rag-reranking-and-context-assembly.md)
- **Builds on:** [Embeddings and cosine similarity](../../ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity.md) — Hybrid search runs a dense vector query over embeddings beside a BM25 query, then merges the two ranked lists.
- **Comes back in:** [RAG reranking and context assembly](../../ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md) — A cross-encoder reranks the top 20 to 50 candidate chunks that hybrid retrieval gathers into a smaller shortlist.
- **Comes back in:** [Multimodal models and visual RAG](../../ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag.md) — Documents are parsed into layout blocks that are indexed and retrieved, as structure-aware chunks are.
