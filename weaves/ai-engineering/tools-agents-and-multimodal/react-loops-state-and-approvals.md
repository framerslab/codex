---
id: 51cd90c8-5df1-5683-bc17-be7a3502abda
slug: react-loops-state-and-approvals
title: Agent loops, state, and approvals
summary: An **AI agent** pairs a foundation model with a runtime control loop (commonly the **ReAct**,
  or Reason-Act-Observe, pattern) that lets it plan, call a tool, read the observation, and decide whether
  another step is...
extractiveSummary: An **AI agent** pairs a foundation model with a runtime control loop (commonly the
  **ReAct**, or Reason-Act-Observe, pattern) that lets it plan, call a tool, read the observation, and
  decide whether another step is...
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
  - ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/tools-agents-and-multimodal/multimodal-models-and-rag
  - ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Agent loops, state, and approvals

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Tools, agents, and multimodal AI on [Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An **AI agent** pairs a foundation model with a runtime control loop (commonly the **ReAct**, or Reason-Act-Observe, pattern) that lets it plan, call a tool, read the observation, and decide whether another step is needed. Production agent runtimes should enforce hard step, token, and wall-clock time bounds, detect repeated failing or identical empty-result calls to exit with a deterministic fallback, and ask for **human-in-the-loop approval** before high-impact actions.

## Core Rule

Use a fixed workflow when the steps are known. For an agent loop, cap steps, total tokens, and wall-clock time in code. Stop with a fallback on repeated failing or empty calls. Require human approval before write actions.

## Key Steps

1. Classify every declared tool as `read` (auto-executed within budget) or `write` (paused for explicit human confirmation before execution).
2. Configure hard loop limits (`max_steps`, `max_total_tokens`, and `timeout_seconds`) in application code, not in the prompt.
3. Record each `(tool, args)` call that failed or came back empty. When the model asks for the same call again, stop with a fallback or ask the user.
4. When pausing, save the loop state (`step`, `tokens_used`, `pending_approval`, and the calls made so far). On an explicit approval, reload it, check the budget again, run the approved call, and go on with the remaining steps.
5. Compact older verbose tool outputs into short structured summaries once working memory crosses a token threshold.

## Watch Out

Relying solely on a system prompt instruction telling the model to stop after 3 steps and ask before refunding instead of enforcing limits in code. Prompts express instructions the model can ignore; caps and approval gates in the controller's code run whatever the model writes.

## Diagrams

![State diagram starting at Plan, which sends the next tool call to CheckBudget. Over the step, token, or time cap it goes to Fallback and exits; within budget it goes to CheckRepeat. There a repeated failed or empty call goes to Fallback, a write without approval goes to Approve, and a read or an approved write goes to Act. Approve returns to CheckBudget when approved and exits when rejected. Act passes the tool result to Observe, which returns to Plan for more steps or exits when done.](./assets/diagrams/react-loops-state-and-approvals-picture-1.svg)

## Connections

- **Interactive lesson:** [Agent loops, state, and approvals on Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals.md)
- **Previous in unit:** [Function schemas and tool calling](./function-schemas-and-tool-calling.md)
- **Next in unit:** [Multimodal models and visual RAG](./multimodal-models-and-rag.md)
- **Builds on:** [Function schemas and tool calling](../../ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling.md) — An agent's control loop calls a tool, reads the observation it returns, and decides whether another step is needed.
- **Builds on:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — Tool output added at each turn can fill the context window unless older parts are summarized or pruned.
- **Comes back in:** [Prompt injection and OWASP risks](../../ai-engineering/safety-operations-and-ux/prompt-injection-and-owasp-risks.md) — Human approval before a write limits what an injected instruction can do.
