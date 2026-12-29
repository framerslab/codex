---
id: 5fd80fe0-1dbd-526c-be5a-39fbcaa7b45d
slug: function-schemas-and-tool-calling
title: Function schemas and tool calling
summary: '**Tool calling** lets a foundation model ask your application to run a specific function (such
  as querying an order database or running a calculator) by emitting a structured tool name and JSON argument
  object.'
extractiveSummary: '**Tool calling** lets a foundation model ask your application to run a specific function
  (such as querying an order database or running a calculator) by emitting a structured tool name and
  JSON argument object.'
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
  - ai-engineering/models-and-prompting/structured-outputs-and-validation
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Function schemas and tool calling

> **Distilled Summary** — Part of [Applied AI Engineering (LLMs)](https://quarry.school/courses/ai-engineering/) → Tools, agents, and multimodal AI on [Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Tool calling** lets a foundation model ask your application to run a specific function (such as querying an order database or running a calculator) by emitting a structured tool name and JSON argument object. The model never executes code directly; your runtime validates the arguments, enforces permissions, runs the function, and returns the observation.

## Core Rule

Expose narrow, least-privilege tools with strict JSON Schemas. Dispatch through an explicit allowlist, and validate arguments and caller permissions before execution. Return compact, structured JSON observations.

## Key Steps

1. Give each tool one crisp purpose, a descriptive snake_case name, and a JSON Schema specifying required keys, types, enums, and `additionalProperties: false`.
2. Register callable tools in an explicit `TOOLS = {"get_order": get_order}` allowlist dictionary so unknown names are rejected.
3. Validate argument types, ranges, and authenticated user permissions in code before touching any database or external API.
4. Give each call to a write or network tool an overall deadline. Make one idempotency key for each write and send the same key with every retry of it, so the receiving system can recognize the retry. A read timeout alone is not a deadline: it can start again each time data arrives.
5. Return compact, relevant JSON fields (not raw 50 KB API dumps) so tool observations do not flood the context window.

## Watch Out

Exposing overly broad tools (such as `run_sql(query)` or `http_fetch(any_url)`) lets a prompt injection or a model mistake reach data and writes that the task never needed. Replace generic admin tools with narrow, parameterized read/write actions scoped to the signed-in user's permissions.

## Diagrams

![Sequence diagram between App, LLM, and Tool. App sends Prompt plus tool defs to LLM; LLM replies call get_order(id); App validates and executes Tool; Tool returns JSON result; App sends Tool observation to LLM; LLM returns Grounded answer.](./assets/diagrams/function-schemas-and-tool-calling-picture-1.svg)

## Connections

- **Interactive lesson:** [Function schemas and tool calling on Quarry School](https://quarry.school/courses/ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/ai-engineering/tools-agents-and-multimodal/function-schemas-and-tool-calling.md)
- **Next in unit:** [Agent loops, state, and approvals](./react-loops-state-and-approvals.md)
- **Builds on:** [Structured outputs and JSON schemas](../../ai-engineering/models-and-prompting/structured-outputs-and-validation.md) — A tool definition carries a JSON Schema for its parameters, and code checks the argument values before a function runs.
- **Comes back in:** [Agent loops, state, and approvals](../../ai-engineering/tools-agents-and-multimodal/react-loops-state-and-approvals.md) — An agent's control loop calls a tool, reads the observation it returns, and decides whether another step is needed.
