---
id: 077159a1-e6ee-5d17-9ef7-6cb1574b68db
slug: array-transformations-map-filter-reduce
title: Transforming arrays with map and reduce
summary: Array transformation methods process ordered lists without mutating the original array.
extractiveSummary: Array transformation methods process ordered lists without mutating the original array.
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
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  - javascript/dom-and-browser-events/querying-and-updating-the-dom-safely
  - react/components-jsx-and-rendering/conditional-ui-lists-and-keys
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Transforming arrays with map and reduce

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Array transformation methods process ordered lists without mutating the original array. `map` transforms every element into a new array of equal length, `filter` keeps only elements matching a predicate, and `reduce` folds all elements into a single accumulated value such as a sum, count, or lookup table.

## Core Rule

Pass an initial value to `reduce` (such as `0` or `{}`) to define the return value for empty arrays, and pass a numeric comparator `(a, b) => a - b` when sorting numbers.

## Key Steps

1. Filter first (`arr.filter(...)`) so later `map` steps run only on the elements you keep.
2. Use `map` only when producing a new array of transformed values; use `for...of` for side effects like logging.
3. Supply an explicit initial accumulator as the second argument of `reduce((acc, item) => ..., initial)`.
4. Sort numbers with `arr.toSorted((a, b) => a - b)` to get a numerically ordered copy without mutating `arr`.

## Watch Out

Calling `[10, 2, 1].sort()` without a comparator sorts lexicographically as strings (`[1, 10, 2]`) and mutates the original array in place. Similarly, calling `[].reduce((a, b) => a + b)` without an initial value throws a `TypeError`.

## Diagrams

![Left-to-right pipeline diagram transforming an array through filter, map, and reduce into a single numeric total.](./assets/diagrams/array-transformations-map-filter-reduce-picture-1.svg)

## Connections

- **Interactive lesson:** [Transforming arrays with map and reduce on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md)
- **Previous in unit:** [Objects, destructuring, and references](./objects-destructuring-and-references.md)
- **Next in unit:** [Maps, Sets, and JSON](./maps-sets-and-json-serialization.md)
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Passing arrow callbacks into higher-order functions
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Avoiding unintended shared-reference mutation by returning new collections
- **Comes back in:** [Querying and updating the DOM](../../javascript/dom-and-browser-events/querying-and-updating-the-dom-safely.md) — Converting an iterable node collection to an array for map or filter
- **Comes back in:** [Conditional UI, lists, and keys](../../react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md) — Filtering and mapping arrays of data records into arrays of rendered JSX elements
