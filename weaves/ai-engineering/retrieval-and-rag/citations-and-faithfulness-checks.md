---
id: a3a332af-349f-5ab3-ba0d-536c3056af92
slug: citations-and-faithfulness-checks
title: Citations and groundedness checks
summary: '**Citation grounding** ties each factual claim in a RAG answer to the identifiers of chunks
  in its prompt, so users and automated checks can look at the evidence.'
extractiveSummary: '**Citation grounding** ties each factual claim in a RAG answer to the identifiers
  of chunks in its prompt, so users and automated checks can look at the evidence.'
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
  - ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly
  - ai-engineering/models-and-prompting/structured-outputs-and-validation
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Citations and groundedness checks

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Retrieval and RAG pipelines on [Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Citation grounding** ties each factual claim in a RAG answer to the identifiers of chunks in its prompt, so users and automated checks can look at the evidence. **Faithfulness** measures whether every statement stays within the retrieved passages, while an explicit **abstention** rule instructs the model to report insufficient evidence rather than guessing when retrieved passages do not answer the question.

## Core Rule

Map short chunk IDs to canonical links on the server. Instruct the model to abstain when the context lacks evidence. Verify in code that every cited ID was in the final prompt, and check separately that the chunk supports the claim.

## Key Steps

1. Label each chunk that goes into the prompt with a short ID (`c1`, `c2`, `c3`), and store its URL and text on the server under that ID.
2. Require structured `{claim, citations}` items from the generator, and an explicit `insufficient_evidence` status when the context does not answer the question.
3. Run a deterministic check that rejects a response when a claim has no citation or cites an ID that was not in the final prompt. A chunk that was retrieved and then skipped during packing does not count.
4. Add a faithfulness check that tests whether each cited chunk entails its claim.
5. Render checked citations as links that show the source snippet, so readers can inspect the evidence.

## Watch Out

Treating the presence of a `[c1]` tag as proof of truth: a model can attach a real chunk ID to a claim that the chunk never supports (citation misattribution). Check on sensitive answers that the cited chunk entails the claim. Finding a quoted sentence in the chunk shows only that the words are there; the claim built on them can say the opposite.

## Diagrams

![Top-down flowchart: Draft claim leads to decision Supported by chunk?; yes branches to Attach chunk ID, and no branches to Abstain or revise.](./assets/diagrams/citations-and-faithfulness-checks-picture-1.svg)

## Connections

- **Interactive lesson:** [Citations and groundedness checks on Quarry School](https://quarry.school/courses/ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/retrieval-and-rag/citations-and-faithfulness-checks.md)
- **Previous in unit:** [RAG reranking and context assembly](./rag-reranking-and-context-assembly.md)
- **Builds on:** [RAG reranking and context assembly](../../ai-engineering/retrieval-and-rag/rag-reranking-and-context-assembly.md) — A cited ID counts only when its chunk was packed into the final prompt; a chunk skipped during packing does not.
- **Builds on:** [Structured outputs and JSON schemas](../../ai-engineering/models-and-prompting/structured-outputs-and-validation.md) — Structured claim-and-citation pairs let application code catch a missing or unknown source ID before the answer is shown.
- **Comes back in:** [Golden sets and retrieval metrics](../../ai-engineering/evaluation-and-adaptation/golden-evals-and-retrieval-metrics.md) — Citation checks on the generated claims are scored apart from Recall@k and MRR, which measure retrieval.
