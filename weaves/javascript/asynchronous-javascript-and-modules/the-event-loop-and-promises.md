---
id: 3e2e8a6a-d910-5ee2-8229-e0980db424d2
slug: the-event-loop-and-promises
title: The event loop and Promises
summary: JavaScript executes code on one main call stack coordinated by an event loop that drains the
  microtask queue before taking the next macrotask.
extractiveSummary: JavaScript executes code on one main call stack coordinated by an event loop that drains
  the microtask queue before taking the next macrotask.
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
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests
  - backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# The event loop and Promises

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Asynchronous JavaScript and modules on [Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

JavaScript executes code on one main call stack coordinated by an event loop that drains the microtask queue before taking the next macrotask. A `Promise` represents an eventual asynchronous result transitioning once from `pending` to either `fulfilled` or `rejected`, scheduling `.then`, `.catch`, and `.finally` callbacks as microtasks.

## Core Rule

After the current task's synchronous code finishes, the event loop drains the microtask queue (such as Promise reactions) before running another eligible macrotask, if one is available (a `setTimeout` callback is one example). Return nested promises inside `.then` chains, attach a `.catch` handler to handle rejections, and handle any rejection produced if the `.catch` handler itself throws or returns a rejected promise.

## Key Steps

1. Trace all top-level synchronous lines first before predicting any callback output.
2. Record each triggered `.then` or `.catch` reaction in the microtask queue once its parent promise is settled and the handler is attached (immediately on attachment if the promise is already settled, as with `Promise.resolve("ok").then(...)`), and record a `setTimeout` callback in the macrotask queue once its timer expires.
3. Drain every microtask in order as soon as the synchronous call stack empties.
4. Only after the microtask queue is empty, dequeue and run the next macrotask.

## Watch Out

Forgetting to `return` a nested Promise inside `.then(() => { fetchNext(); })` breaks the chain: the next `.then` runs immediately with `undefined` instead of waiting for `fetchNext()`. Also remember that calling `resolve(1)` followed by `reject(new Error())` ignores the second call because a Promise settles only once.

## Diagrams

![State machine showing Pending transitioning via resolve(non-thenable val) to Fulfilled or via reject(err) to Rejected, with both settled states leading to termination.](./assets/diagrams/the-event-loop-and-promises-picture-1.svg)

## Connections

- **Interactive lesson:** [The event loop and Promises on Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises.md)
- **Next in unit:** [Async, await, and parallel work](./async-await-and-parallel-requests.md)
- **Builds on:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Scheduling asynchronous timer callbacks with setTimeout
- **Comes back in:** [Async, await, and parallel work](../../javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md) — Understanding Promise settlement states and microtask resumption
- **Comes back in:** [Queues, retries, and dead letters](../../backend-development/async-queues-and-realtime-apis/background-queues-retries-and-dlq.md) — Separating single-process event loop async I/O from multi-process worker queues keeps HTTP responsive.
