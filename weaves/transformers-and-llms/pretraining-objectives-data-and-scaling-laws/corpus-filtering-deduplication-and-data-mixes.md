---
id: 7ad76f3b-7a98-504a-a8f2-41692b6c57b8
slug: corpus-filtering-deduplication-and-data-mixes
title: Corpus filtering, deduplication, and data mixes
summary: Web-scale pretraining corpora (such as Common Crawl dumps totaling petabytes of HTML) contain
  navigation boilerplate, machine-generated text, duplicated templates, and sensitive personal information.
extractiveSummary: Web-scale pretraining corpora (such as Common Crawl dumps totaling petabytes of HTML)
  contain navigation boilerplate, machine-generated text, duplicated templates, and sensitive personal
  information.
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
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization
  - transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/compute-optimal-chinchilla-scaling-laws
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Corpus filtering, deduplication, and data mixes

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Pretraining objectives, data, and scaling laws on [Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Web-scale pretraining corpora (such as Common Crawl dumps totaling petabytes of HTML) contain navigation boilerplate, machine-generated text, duplicated templates, and sensitive personal information. A multi-stage **curation pipeline** extracts main text from HTML, runs language identification, applies **heuristic filters** (document length bounds, symbol-to-word ratios, ellipsis/repetition thresholds), removes exact and near-duplicate copies, scrubs PII patterns (emails, phone numbers, IP addresses), and scores remaining documents with lightweight **model-based quality classifiers** (such as fastText classifiers trained on curated reference text).

## Core Rule

Run extraction, language ID, and rule-based heuristic filters before deduplication and model classifiers, select MinHash LSH `(b, r)` parameters from candidate probability `1 - (1 - s^r)^b` and heuristic threshold `(1 / b)^(1 / r)`, and remove documents containing held-out benchmark exact or n-gram overlaps from training shards.

## Key Steps

1. Strip HTML markup and filter by language probability and fast rule checks (word counts, mean word length, lines that end in an ellipsis).
2. Remove exact URL and document-hash duplicates, plus repeated boilerplate substrings across documents.
3. Tokenize documents into `k`-shingles, compute `b * r` MinHash values per document with the same `b * r` independent hash functions for all of them, hash each band of `r` values into buckets, compute exact Jaccard similarity on colliding candidate pairs first, and when a pair exceeds the similarity cutoff, keep one document of each cluster of duplicates and remove the others.
4. Redact structured PII strings (emails, phone numbers, IP addresses) and score remaining documents with a fast linear/n-gram quality classifier.
5. Run benchmark decontamination (checking exact and n-gram overlap against held-out evaluation sets) to remove contaminated documents before training.

## Watch Out

Fitting a quality filter to a narrow single source (such as Wikipedia alone) discards text that differs too much from that source, which severely limits the diversity of the corpus. When packed documents are to be trained independently, `<eos>` delimiters are not enough: they mark where a document ends but do not mask attention to the documents before it, which takes block-diagonal document masks. Those masks in turn do not remove the target that asks one document to predict the first token of the next; the loss mask has to do that.

## Diagrams

![Left-to-right pipeline flowchart: Raw HTML Crawl -> Text Extract -> Language ID and Heuristics -> Exact and MinHash LSH Dedup -> PII Scrub and Quality Classifier -> Domain Mix Packing.](./assets/diagrams/corpus-filtering-deduplication-and-data-mixes-picture-1.svg)

## Connections

- **Interactive lesson:** [Corpus filtering, deduplication, and data mixes on Quarry School](https://quarry.school/courses/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/pretraining-objectives-data-and-scaling-laws/corpus-filtering-deduplication-and-data-mixes.md)
- **Previous in unit:** [Next-token cross-entropy and perplexity](./next-token-cross-entropy-and-perplexity.md)
- **Next in unit:** [Compute-optimal Chinchilla scaling laws](./compute-optimal-chinchilla-scaling-laws.md)
- **Builds on:** [BPE, WordPiece, and subword tokenization](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/bpe-wordpiece-and-subword-tokenization.md) — Pretraining data pipelines tokenize filtered documents and separate packed sequences with reserved <eos> special tokens.
- **Builds on:** [Causal self-attention and multi-head projections](../../transformers-and-llms/tokenization-embeddings-and-attention-mechanics/causal-self-attention-and-multi-head-projections.md) — The causal mask lets a position read every position before it, so when packed documents are to be trained independently, block-diagonal document masks also have to hide the documents before its own.
