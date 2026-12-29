---
id: 89134d94-92e2-5a74-9465-168603d21144
slug: multimodal-models-and-rag
title: Multimodal models and visual RAG
summary: '**Multimodal foundation models** take more than one kind of input, such as text with images
  or audio, and turn the other signals into tokens that the model processes together with the text.'
extractiveSummary: '**Multimodal foundation models** take more than one kind of input, such as text with
  images or audio, and turn the other signals into tokens that the model processes together with the text.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - ai-engineering
  - tools-agents-and-multimodal
tags:
- ai-engineering
- computing
- distilled-summary
- quarry-school
- tools-agents-and-multimodal
relationships:
  prerequisites: &id001
  - ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals
  - ai-engineering/retrieval-and-rag/chunking-and-hybrid-search
  - ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Multimodal models and visual RAG

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Tools, agents, and multimodal AI on [Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Multimodal foundation models** take more than one kind of input, such as text with images or audio, and turn the other signals into tokens that the model processes together with the text. **Multimodal RAG** can combine **layout-aware OCR** for dense tables and text with vision-language models (VLMs) for charts, diagrams, and scanned pages.

## Core Rule

Resize images deliberately, and check the token cost against the model's own rules. Use layout-aware parsing for tables and columns during ingestion. Retrieve the top candidate pages or figure crops before calling a vision-language model.

## Key Steps

1. Inspect your corpus first: separate text-heavy pages, structured tables, charts/diagrams, and scanned pages.
2. Run layout-aware OCR or document parsing to convert tables into markdown or JSON with their row and column headers, and spot-check the result.
3. Generate concise text summaries or multimodal page embeddings for figures and charts so they are searchable alongside text chunks.
4. Compute the image tokens with the rules of your model and detail setting, resizing included, and downscale oversized scans before sending page images to a VLM.
5. Cite the page and the region, with the unit and the origin of the coordinates, for example `{"url": "report.pdf#page=4", "box": [72, 310, 540, 402], "unit": "pt", "origin": "top-left"}`, so users can check extracted numbers against the page.

## Watch Out

Downscaling a dense table or fine-print invoice screenshot too aggressively can make the model misread digits: in one test of multimodal LLMs, character recognition fell sharply below about 150 ppi. Validate OCR/VLM numeric extraction on a small set of real documents at your chosen resolution and cross-check row totals programmatically.

## Diagrams

![Left-to-right flowchart: PDF / Image branches into Layout + OCR and Vision encoder; both write to a Hybrid index database, which supplies top-k candidate pages or layout blocks to a Vision-language model (VLM) that produces a Grounded answer.](./assets/diagrams/multimodal-models-and-rag-picture-1.svg)

## Connections

- **Interactive lesson:** [Multimodal models and visual RAG on Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag.md)
- **Previous in unit:** [Agent loops, state, and approvals](./react-loops-state-and-approvals.md)
- **Builds on:** [Chunking and BM25 hybrid search](../../ai-engineering/retrieval-and-rag/chunking-and-hybrid-search.md) — Documents are parsed into layout blocks that are indexed and retrieved, as structure-aware chunks are.
- **Builds on:** [RAG reranking and context assembly](../../ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md) — Visual RAG passes only top reranked page images into a vision-language model to stay within visual token budgets.
