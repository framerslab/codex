---
id: 208bc8ac-9bcd-5a51-8ab2-31796d1b81dd
slug: maps-sets-and-json-serialization
title: Maps, Sets, and JSON
summary: '`Map` stores key-value pairs with keys of any type in insertion order, and `Set` stores unique
  values with fast membership checks.'
extractiveSummary: '`Map` stores key-value pairs with keys of any type in insertion order, and `Set` stores
  unique values with fast membership checks.'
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
  - javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  - javascript/values-functions-and-scope/control-flow-and-iteration
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  - backend-development/http-and-rest-api-design/rest-resources-pagination-openapi
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Maps, Sets, and JSON

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

`Map` stores key-value pairs with keys of any type in insertion order, and `Set` stores unique values with fast membership checks. JSON (`JavaScript Object Notation`) serializes plain objects, arrays, strings, numbers, booleans, and `null` to text with `JSON.stringify` and restores them with `JSON.parse` for storage or network transfer.

## Core Rule

Use `Set` for unique collections and `.has()` membership checks, `Map` for dynamic key-value tables, and convert both to arrays or plain objects before calling `JSON.stringify`.

## Key Steps

1. Deduplicate an array in one expression with `[...new Set(items)]`.
2. Update a frequency table with `counts.set(key, (counts.get(key) ?? 0) + 1)`.
3. Before `JSON.stringify`, turn a `Set` into `[...set]` and a string-keyed `Map` into `Object.fromEntries(map)` (or `[...map]` for non-string keys).
4. Wrap `JSON.parse` on external text in `try`/`catch` because invalid JSON syntax throws a `SyntaxError`.

## Watch Out

Passing a `Map` or `Set` straight to `JSON.stringify(new Set([1, 2]))` silently returns `"{}"` because `JSON.stringify` only reads enumerable own object properties. Unlike JavaScript object literals, JSON syntax requires double quotes around every key and string and forbids trailing commas.

## Diagrams

![Grouped bar chart comparing linear worst-case lookup growth for Array against flat typical lookup work for Set across increasing collection sizes.](./assets/diagrams/maps-sets-and-json-serialization-picture-1.svg)

## Connections

- **Interactive lesson:** [Maps, Sets, and JSON on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md)
- **Previous in unit:** [Transforming arrays with map and reduce](./array-transformations-map-filter-reduce.md)
- **Next in unit:** [Regular expressions and text matching](./regular-expressions-and-text-matching.md)
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Using spread syntax to convert collections into plain arrays
- **Builds on:** [Control flow and loops](../../javascript/values-functions-and-scope/control-flow-and-iteration.md) — Using nullish coalescing (??) to initialize missing frequency counts
- **Comes back in:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Handling SyntaxError thrown by JSON.parse on malformed text
- **Comes back in:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Serializing and restoring structured objects with JSON.stringify and JSON.parse
- **Comes back in:** [Fetching APIs, CORS, and failures](../../javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md) — Encoding request payloads with JSON.stringify
- **Comes back in:** [REST resources, cursors, OpenAPI](../../backend-development/http-and-rest-api-design/rest-resources-pagination-openapi.md) — JSON serialization rules require explicit OpenAPI contract validation on API payloads.
