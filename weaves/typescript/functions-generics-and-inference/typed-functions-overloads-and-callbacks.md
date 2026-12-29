---
id: eaf1bbd2-16e4-544b-b7a9-d5139e62df9d
slug: typed-functions-overloads-and-callbacks
title: Typed functions, overloads, and callbacks
summary: 'TypeScript describes function values with function type expressions such as `(value: number,
  index: number) => number`, supports optional (`?`), default, and rest (`...bonus: number[]`) parameters,
  and distinguishes a...'
extractiveSummary: 'TypeScript describes function values with function type expressions such as `(value:
  number, index: number) => number`, supports optional (`?`), default, and rest (`...bonus: number[]`)
  parameters, and distinguishes a...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - functions-generics-and-inference
tags:
- computing
- distilled-summary
- functions-generics-and-inference
- quarry-school
- typescript
relationships:
  prerequisites: &id001
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/functions-generics-and-inference/generics-constraints-and-defaults
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Typed functions, overloads, and callbacks

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Functions, generics, and inference on [Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript describes function values with function type expressions such as `(value: number, index: number) => number`, supports optional (`?`), default, and rest (`...bonus: number[]`) parameters, and distinguishes a `void` return type from `undefined`. When a function's return type depends on which input shape a caller passes, function overloads declare specific call signatures above a single shared implementation.

## Core Rule

Annotate function parameters when their types cannot be inferred or when an explicit type is part of the API contract, use `() => void` for callbacks whose return value is ignored, omit `?` on callback parameters unless the caller may omit that argument, and use overloads only when a union signature cannot preserve the accepted calls and their return types.

## Key Steps

1. Define reusable callback shapes with a type alias such as `type NumberMapper = (value: number, index: number) => number`.
2. Type rest parameters as arrays (`...bonus: number[]`) and keep optional parameters after required ones.
3. When overloading a function, list the most specific overload signatures first and write one compatible implementation signature below them.
4. Use `void` (not `undefined`) on callback types whose return values are discarded by the higher-order function.

## Watch Out

Because the overload implementation signature is hidden from callers, passing a union value `x: number | number[]` to `formatValue(x)` fails unless an overload accepts the union directly. Also avoid marking a callback parameter optional (`(n: number, i?: number) => void`) unless the caller may omit that argument: callbacks can already omit trailing parameters, while `?` requires the callback body to handle `i` being `undefined`.

## Diagrams

![Top-down decision flowchart showing overload resolution checking signature 1, then signature 2, or failing to compile.](./assets/diagrams/typed-functions-overloads-and-callbacks-picture-1.svg)

## Connections

- **Interactive lesson:** [Typed functions, overloads, and callbacks on Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks.md)
- **Next in unit:** [Generics, constraints, and defaults](./generics-constraints-and-defaults.md)
- **Builds on:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Annotating function parameters and return types, as in `formatValue(input: number): string`.
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Passing an arrow callback to a higher-order function and invoking it through a parameter.
