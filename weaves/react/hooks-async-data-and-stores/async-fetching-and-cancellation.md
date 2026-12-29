---
id: c20b0b3e-8ea8-5d4d-b694-3b1e57c61d00
slug: async-fetching-and-cancellation
title: Async fetching and cancellation
summary: 'Fetching remote data inside `useEffect` requires two habits that naive snippets miss: passing
  a synchronous effect function (never `useEffect(async () => ...)`, because an `async` function returns
  a `Promise` instead...'
extractiveSummary: 'Fetching remote data inside `useEffect` requires two habits that naive snippets miss:
  passing a synchronous effect function (never `useEffect(async () => ...)`, because an `async` function
  returns a `Promise` instead...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - hooks-async-data-and-stores
tags:
- computing
- distilled-summary
- hooks-async-data-and-stores
- quarry-school
- react
relationships:
  prerequisites: &id001
  - react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks
  - react/reducers-context-and-effects/useeffect-deps-and-cleanup
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  - javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/hooks-async-data-and-stores/external-stores-and-server-caches
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Async fetching and cancellation

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Hooks, async data, and stores on [Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/async-fetching-and-cancellation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/async-fetching-and-cancellation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Fetching remote data inside `useEffect` requires two habits that naive snippets miss: passing a synchronous effect function (never `useEffect(async () => ...)`, because an `async` function returns a `Promise` instead of a cleanup function) and handling out-of-order responses. When a user types `"re"` and quickly types `"react"`, two HTTP requests fly in parallel; if the earlier `"re"` request returns slower than `"react"`, an unguarded `setResults(data)` overwrites the fresher results with stale data.

## Core Rule

Never mark the `useEffect` callback itself `async`; define an inner `async` function, pass an `AbortController` signal to `fetch`, check `res.ok`, and set `ignore = true` plus `controller.abort()` in cleanup.

## Key Steps

1. Declare `const controller = new AbortController(); let ignore = false;` at the top of the `useEffect` body.
2. Define an inner `async function load()` inside the effect that passes `{ signal: controller.signal }` to `fetch(url, { signal: controller.signal })`, checks `if (!res.ok) throw new Error(...)` before parsing JSON, guards every `setData` and `setError` call with `if (!ignore)`, and skips setting error state when `err.name === "AbortError"`.
3. Call `load()` once from the outer `useEffect` body right after defining it, and return `() => { ignore = true; controller.abort(); }` so dependency changes and unmounts cancel the in-flight request.

## Watch Out

Writing `useEffect(async () => { ... }, [id])` returns a Promise instead of a cleanup function, which React flags as an error and leaves cleanup uninvoked. Also remember that a `fetch()` response with HTTP 404 or 500 still resolves without throwing, so skipping `if (!res.ok) throw new Error(...)` tries to render an error body as valid data.

## Diagrams

![Flowchart showing Query A starting Fetch A, user typing B triggering Cleanup to abort A and set ignore true, discarding late A while Fetch B resolves and commits to UI.](./assets/diagrams/async-fetching-and-cancellation-picture-1.svg)

## Connections

- **Interactive lesson:** [Async fetching and cancellation on Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/async-fetching-and-cancellation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/async-fetching-and-cancellation.md)
- **Previous in unit:** [Rules of Hooks and custom hooks](./rules-of-hooks-and-custom-hooks.md)
- **Next in unit:** [External stores and query caches](./external-stores-and-server-caches.md)
- **Builds on:** [useEffect deps and cleanup](../../react/reducers-context-and-effects/useeffect-deps-and-cleanup.md) — Returning a cleanup callback from useEffect to cancel superseded work
- **Builds on:** [Fetching APIs, CORS, and failures](../../javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md) — Checking response.ok because fetch resolves normally on HTTP 404 and 500 statuses
- **Builds on:** [Async, await, and parallel work](../../javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md) — Defining an inner async function to await fetch inside a synchronous effect
- **Comes back in:** [External stores and query caches](../../react/hooks-async-data-and-stores/external-stores-and-server-caches.md) — Replacing repetitive manual fetch effects with a keyed server-state cache
