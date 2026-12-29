---
id: a3fca0cd-627d-5bb9-a7e9-c6e5312ea93c
slug: error-handling-and-debugging
title: Error handling and debugging
summary: Error handling separates expected failures from uncaught exceptions by throwing `Error` instances
  and catching them in `try`/`catch`/`finally` blocks.
extractiveSummary: Error handling separates expected failures from uncaught exceptions by throwing `Error`
  instances and catching them in `try`/`catch`/`finally` blocks.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - objects-arrays-and-prototypes
tags:
- computing
- distilled-summary
- javascript
- objects-arrays-and-prototypes
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/objects-arrays-and-prototypes/prototypes-this-and-classes
  - javascript/values-functions-and-scope/bindings-primitives-and-strict-equality
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - react/routing-performance-and-tooling/error-boundaries-and-lazy-ui
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Error handling and debugging

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/error-handling-and-debugging/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Error handling separates expected failures from uncaught exceptions by throwing `Error` instances and catching them in `try`/`catch`/`finally` blocks. Every built-in error (`TypeError`, `RangeError`, `SyntaxError`, `ReferenceError`) carries a `name`, `message`, and stack trace so code can inspect the failing line, handle expected failures, or rethrow unexpected faults.

## Core Rule

Throw real `Error` objects (never bare strings), catch only errors you know how to handle, rethrow unexpected ones, and place cleanup that runs on both normal and error exits inside `finally`.

## Key Steps

1. Validate untrusted inputs at function boundaries and throw `TypeError` or `RangeError` with a clear message.
2. Wrap only the specific operations that can legitimately fail (such as `JSON.parse` or input parsing) inside `try`.
3. Check `err instanceof RangeError` (or `err.name`) inside `catch` and rethrow (`throw err`) if the error is an unexpected bug.
4. Put cleanup that must always run inside `finally`, and read the first line and top stack frame of any uncaught error before editing code.

## Watch Out

Writing an empty `catch {}` block suppresses `TypeError` or `ReferenceError` exceptions and conceals the failing stack trace. Another trap is putting `return` inside `finally`: a `return` in `finally` overrides any `return` value or thrown exception from `try` or `catch`.

## Diagrams

![Top-down flowchart showing try branching on Throws? to catch on Yes or finally on No, with catch either running finally then continuing when handled or running finally then propagating when rethrown.](./assets/diagrams/error-handling-and-debugging-picture-1.svg)

## Connections

- **Interactive lesson:** [Error handling and debugging on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/error-handling-and-debugging/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md)
- **Previous in unit:** [Prototypes, this, and classes](./prototypes-this-and-classes.md)
- **Builds on:** [Bindings, primitives, and equality](../../javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md) — Converting input with Number() and checking numeric validity before computing
- **Builds on:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — Handling SyntaxError thrown by JSON.parse on malformed text
- **Comes back in:** [Async, await, and parallel work](../../javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md) — Handling failures inside try/catch blocks
- **Comes back in:** [ES modules and testing basics](../../javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md) — Validating invalid inputs by throwing RangeError and asserting failure
- **Comes back in:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Centralized error-handling middleware catches thrown errors and maps safe status responses.
- **Comes back in:** [Error boundaries and lazy UI](../../react/routing-performance-and-tooling/error-boundaries-and-lazy-ui.md) — Handling event-handler exceptions with try/catch where Error Boundaries do not catch
