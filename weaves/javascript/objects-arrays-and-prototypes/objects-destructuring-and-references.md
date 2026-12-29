---
id: a9db54a1-13f0-54df-9788-18be0c5b6c4d
slug: objects-destructuring-and-references
title: Objects, destructuring, and references
summary: JavaScript objects map string or symbol keys to values and are assigned by reference rather than
  copied.
extractiveSummary: JavaScript objects map string or symbol keys to values and are assigned by reference
  rather than copied.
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
  - javascript/values-functions-and-scope/bindings-primitives-and-strict-equality
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  - javascript/objects-arrays-and-prototypes/prototypes-this-and-classes
  - javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro
  - react/components-jsx-and-rendering/components-props-and-purity
  - react/state-events-and-forms/batching-and-immutable-updates
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Objects, destructuring, and references

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/objects-destructuring-and-references/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

JavaScript objects map string or symbol keys to values and are assigned by reference rather than copied. Assigning one object variable to another makes both names point to the same heap object, while destructuring unpacks properties into local bindings and spread syntax (`{ ...obj }`) creates a shallow top-level copy.

## Core Rule

Assignment (`b = a`) aliases the same object; spread (`{ ...a }`) copies only top-level properties; use `structuredClone(a)` when nested objects or arrays must also be independent.

## Key Steps

1. Read fixed property names with dot notation (`item.stock`) and computed keys with brackets (`item[key]`).
2. Unpack needed fields concisely with destructuring (`const { name, stock = 0 } = item`).
3. Produce updated copies without mutating inputs by spreading into a new literal (`const next = { ...item, stock: 2 }`).
4. Use `structuredClone(obj)` whenever nested arrays or sub-objects must not remain shared.

## Watch Out

Assuming `{ ...obj }` isolates nested properties leads to silent aliasing: pushing to `copy.tags` also mutates `item.tags`. Another trap is comparing two distinct objects with `===` (`{ a: 1 } === { a: 1 }` is `false` because `===` compares object references, not property contents).

## Diagrams

![Flowchart showing item and alias referencing one shared heap object, while copy created by spread points to a separate heap object.](./assets/diagrams/objects-destructuring-and-references-picture-1.svg)

## Connections

- **Interactive lesson:** [Objects, destructuring, and references on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/objects-destructuring-and-references/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md)
- **Next in unit:** [Transforming arrays with map and reduce](./array-transformations-map-filter-reduce.md)
- **Builds on:** [Bindings, primitives, and equality](../../javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md) — Knowing what const locks and how strict equality compares references
- **Comes back in:** [Transforming arrays with map and reduce](../../javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md) — Avoiding unintended shared-reference mutation by returning new collections
- **Comes back in:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — Using spread syntax to convert collections into plain arrays
- **Comes back in:** [Prototypes, this, and classes](../../javascript/objects-arrays-and-prototypes/prototypes-this-and-classes.md) — Distinguishing own properties on an object instance from delegated properties
- **Comes back in:** [Static types with TypeScript](../../javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md) — Describing object property shapes and guarding optional or null fields
- **Comes back in:** [Components, props, and purity](../../react/components-jsx-and-rendering/components-props-and-purity.md) — Destructuring props objects with default values and avoiding input mutation
- **Comes back in:** [Batching and immutable updates](../../react/state-events-and-forms/batching-and-immutable-updates.md) — Spreading objects immutably so reference identity changes under Object.is
- **Comes back in:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Reading `p.x` and `p.y` with dot notation to compute the distance from the origin.
