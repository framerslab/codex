---
id: 4a1ce331-289c-513e-b17a-6eccf4c345cd
slug: embeddings-and-cosine-similarity
title: Embeddings and cosine similarity
summary: A **dense embedding** maps a sentence or passage into a fixed-length numeric vector where semantically
  related texts point in similar directions.
extractiveSummary: A **dense embedding** maps a sentence or passage into a fixed-length numeric vector
  where semantically related texts point in similar directions.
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
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/retrieval-and-rag/chunking-and-hybrid-search
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Embeddings and cosine similarity

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Retrieval and RAG pipelines on [Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **dense embedding** maps a sentence or passage into a fixed-length numeric vector where semantically related texts point in similar directions. **Cosine similarity** computes the cosine of the angle between a query vector and each document vector, ranking stored embeddings by directional alignment rather than exact token overlap.

## Core Rule

Encode queries and documents with the same embedding model, or a documented compatible version. L2-normalize vectors when an inner-product search has to rank by cosine similarity. Apply tenant and access filters in a mode that acts before the top k is selected.

## Key Steps

1. Pick one embedding model matched to your language mix and domain, and store its model ID alongside the index.
2. Check every passage's token length against the embedding model's input limit, and split oversized passages before encoding.
3. L2-normalize document and query vectors if the vector index uses the inner product, which then equals cosine similarity. Check the sign of the returned score: pgvector's `<#>` operator returns the negative inner product.
4. Attach structured metadata (`doc_id`, `tenant_id`, `updated_at`, `acl`) to every vector, and choose the engine's pre-filter mode for tenant and access rules.
5. Re-embed the whole corpus when you move to an incompatible embedding model; independently trained models learn different vector spaces.

## Watch Out

Mixing query embeddings from an incompatible new model with stored document vectors from an older model breaks similarity search (with a dimension error or a poor ranking) because the two coordinate spaces do not align. Version each vector collection by embedding model ID and re-embed the corpus when migrating to an incompatible model.

## Diagrams

![Illustrative coordinate vector plane with three sample arrows starting at the origin: query to (4, 3), docA to (5, 1), and docB to (-2, 4), with angle theta marked between query and docA.](./assets/diagrams/embeddings-and-cosine-similarity-picture-1.svg)

## Connections

- **Interactive lesson:** [Embeddings and cosine similarity on Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/embeddings-and-cosine-similarity.md)
- **Next in unit:** [Chunking and BM25 hybrid search](./chunking-and-hybrid-search.md)
- **Builds on:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — Each passage's length in tokens is checked against the embedding model's input limit before encoding.
- **Comes back in:** [Chunking and BM25 hybrid search](../../ai-engineering/retrieval-and-rag/chunking-and-hybrid-search.md) — Hybrid search runs a dense vector query over embeddings beside a BM25 query, then merges the two ranked lists.
