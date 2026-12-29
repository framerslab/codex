---
id: 8a544ddb-96ca-5c4d-9dff-67f7ec0ce1b6
slug: forms-timers-urls-and-browser-storage
title: Forms, timers, URLs, and storage
summary: 'Web applications coordinate user input and client state through four built-in browser APIs:
  HTML form `submit` handling with `FormData` and `event.preventDefault()`, asynchronous timers (`setTimeout`
  and...'
extractiveSummary: 'Web applications coordinate user input and client state through four built-in browser
  APIs: HTML form `submit` handling with `FormData` and `event.preventDefault()`, asynchronous timers
  (`setTimeout` and...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - dom-and-browser-events
tags:
- computing
- distilled-summary
- dom-and-browser-events
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/dom-and-browser-events/events-bubbling-and-delegation
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/reducers-context-and-effects/refs-and-dom-escape-hatches
  - react/routing-performance-and-tooling/client-routing-and-url-state
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Forms, timers, URLs, and storage

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → DOM and browser events on [Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Web applications coordinate user input and client state through four built-in browser APIs: HTML form `submit` handling with `FormData` and `event.preventDefault()`, asynchronous timers (`setTimeout` and `setInterval`), structured `URL` and `URLSearchParams` parsing, and key-value `localStorage` or `sessionStorage` strings stored per origin across page reloads.

## Core Rule

Handle form submissions on the `submit` event and call `preventDefault()` in the submit handler when JavaScript needs to cancel the browser's default form submission, parse and build query parameters with `URL` / `URLSearchParams`, serialize structured `localStorage` data as JSON (never secrets), and clear timers before replacing them or tearing down a view.

## Key Steps

1. Attach a `submit` listener on the form, call `event.preventDefault()` when handling submission in JavaScript to cancel the browser's default form submission, and read fields via `new FormData(event.currentTarget)`.
2. Construct and update URLs with `new URL(...)` and `url.searchParams.set(key, value)` so `URLSearchParams` encodes spaces as `+` and reserved characters such as `&` as `%26`.
3. Persist plain preferences via `localStorage.setItem(key, JSON.stringify(obj))` and wrap `JSON.parse(localStorage.getItem(key) ?? "null")` in `try`/`catch`.
4. Save the handle returned by `setTimeout` or `setInterval` and call `clearTimeout(id)` / `clearInterval(id)` before scheduling a replacement or tearing down a view.

## Watch Out

Web Storage (`localStorage` and `sessionStorage`) stores strings only: `localStorage.setItem("ok", false)` reads back as the truthy string `"false"`, and `localStorage` is readable by any script on the origin, so never store session tokens or passwords there. Also remember `setTimeout(fn, 100)` specifies a minimum delay of 100 ms, not an exact execution time.

## Diagrams

![Left-to-right flowchart showing Form submit passing through preventDefault, Read FormData, and Validate fields, then branching to URLSearchParams and through JSON.stringify into localStorage.](./assets/diagrams/forms-timers-urls-and-browser-storage-picture-1.svg)

## Connections

- **Interactive lesson:** [Forms, timers, URLs, and storage on Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md)
- **Previous in unit:** [Events, bubbling, and delegation](./events-bubbling-and-delegation.md)
- **Builds on:** [Events, bubbling, and delegation](../../javascript/dom-and-browser-events/events-bubbling-and-delegation.md) — Cancelling default form submission behavior with event.preventDefault()
- **Builds on:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — Serializing and restoring structured objects with JSON.stringify and JSON.parse
- **Comes back in:** [The event loop and Promises](../../javascript/asynchronous-javascript-and-modules/the-event-loop-and-promises.md) — Scheduling asynchronous timer callbacks with setTimeout
- **Comes back in:** [Controlled and uncontrolled forms](../../react/state-events-and-forms/controlled-and-uncontrolled-forms.md) — Cancelling default form submission and reading uncontrolled form controls with FormData
- **Comes back in:** [Refs and DOM escape hatches](../../react/reducers-context-and-effects/refs-and-dom-escape-hatches.md) — Storing interval and timeout handles so they can be cleared cleanly
- **Comes back in:** [Client routing and URL state](../../react/routing-performance-and-tooling/client-routing-and-url-state.md) — Parsing path segments and query strings with URL and URLSearchParams
