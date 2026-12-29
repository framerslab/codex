---
id: 83a2cfd5-5989-527e-bb12-1a368b0d1e00
slug: async-await-and-parallel-requests
title: Async, await, and parallel work
summary: An `async` function always returns a `Promise`, and `await` pauses that function's execution
  until the awaited promise settles without blocking the main thread.
extractiveSummary: An `async` function always returns a `Promise`, and `await` pauses that function's
  execution until the awaited promise settles without blocking the main thread.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - asynchronous-javascript-and-modules
tags:
- asynchronous-javascript-and-modules
- computing
- distilled-summary
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  - react/hooks-async-data-and-stores/async-fetching-and-cancellation
  - typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Async, await, and parallel work

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Asynchronous JavaScript and modules on [Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An `async` function always returns a `Promise`, and `await` pauses that function's execution until the awaited promise settles without blocking the main thread. Running independent requests sequentially with separate `await` lines sums their latencies, whereas starting independent calls first and passing their promises to `Promise.all` or `Promise.allSettled` overlaps their wait times so total elapsed time matches the slowest task when all tasks settle without an early `Promise.all` rejection.

## Core Rule

Await sequentially when a data dependency, required side-effect ordering, or another constraint (such as a rate limit) requires sequential execution; otherwise, start independent tasks together and pass their promises to `Promise.all` (fail-fast) or `Promise.allSettled` (collect every outcome).

## Key Steps

1. Mark functions that use `await` as `async` and handle expected rejections with `try`/`catch`.
2. Check whether two asynchronous operations have a data dependency, required side-effect order, or constraint such as a rate limit before placing `await` on consecutive lines.
3. Use `const [a, b] = await Promise.all([taskA(), taskB()])` when both results are required and either failure should reject the group.
4. Use `await Promise.allSettled([...])` when every task's individual `status` (`fulfilled` or `rejected`) must be inspected.

## Watch Out

Writing `items.forEach(async (item) => { await save(item); })` does NOT wait for the async callbacks to finish and swallows rejections because `forEach` ignores returned Promises. Use `for (const item of items) { await save(item); }` for sequential work or `await Promise.all(items.map(save))` for concurrent work.

## Diagrams

![Bar chart contrasting total wait time bars across sequential execution, Promise.all, and Promise.race for independent tasks.](./assets/diagrams/async-await-and-parallel-requests-picture-1.svg)

## Connections

- **Interactive lesson:** [Async, await, and parallel work on Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md)
- **Previous in unit:** [The event loop and Promises](./the-event-loop-and-promises.md)
- **Next in unit:** [Fetching APIs, CORS, and failures](./fetching-apis-cors-and-failures.md)
- **Builds on:** [The event loop and Promises](../../javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises.md) — Understanding Promise settlement states and microtask resumption
- **Builds on:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Handling failures inside try/catch blocks
- **Comes back in:** [Fetching APIs, CORS, and failures](../../javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md) — Awaiting asynchronous promises inside try/catch
- **Comes back in:** [Async fetching and cancellation](../../react/hooks-async-data-and-stores/async-fetching-and-cancellation.md) — Defining an inner async function to await fetch inside a synchronous effect
- **Comes back in:** [Typed async, Promises, and error results](../../typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results.md) — Awaiting `fetchRawPort` inside `try`/`catch` and collecting three independent `loadPort` results in input order with `Promise.all`.
