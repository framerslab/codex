---
id: e29e2376-9841-52c9-b7a9-e6db3e1f8556
slug: type-erasure-and-runtime-schema-validation
title: Type erasure and runtime schema validation
summary: TypeScript checks types during compilation and erases every type annotation, `interface`, `type`
  alias, and `as` assertion before emitting JavaScript.
extractiveSummary: TypeScript checks types during compilation and erases every type annotation, `interface`,
  `type` alias, and `as` assertion before emitting JavaScript.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - modules-declarations-and-runtime-validation
tags:
- computing
- distilled-summary
- modules-declarations-and-runtime-validation
- quarry-school
- typescript
relationships:
  prerequisites: &id001
  - typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation
  - typescript/functions-generics-and-inference/type-predicates-and-assertion-functions
  - typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks
  requires: *id001
  references:
  - javascript
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Type erasure and runtime schema validation

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Modules, declarations, and runtime validation on [Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript checks types during compilation and erases every type annotation, `interface`, `type` alias, and `as` assertion before emitting JavaScript. Because none of those types exist when the JavaScript engine executes your code, static typing checks calls inside your compiled codebase and cannot verify untrusted bytes arriving from `JSON.parse`, HTTP responses, environment variables, or form inputs.

## Core Rule

Treat every decoded external payload as `unknown`, never trust `JSON.parse(...) as T`, and parse untrusted input with a runtime validator or schema at the boundary before passing it to typed domain code.

## Key Steps

1. Annotate the result of `JSON.parse(...)` or `await res.json()` as `unknown` so TypeScript rejects property reads until narrowed.
2. Write a runtime type guard (such as `isRecord`) and a boundary parser that checks every required key, primitive type, and numeric range.
3. Return a fresh object matching the domain type when all checks pass, and throw an error at the boundary when any check fails.
4. For large API surfaces, use a runtime schema library that infers the TypeScript type directly from the runtime schema.

## Watch Out

Writing `const order = JSON.parse(raw) as Order` or trusting `await response.json()` (whose built-in return type is `Promise<any>`) bypasses compile-time narrowing checks without adding any runtime validation. Remember also that in JavaScript `typeof null === "object"` and `typeof [] === "object"`, so plain-object guards must check `value !== null && !Array.isArray(value)`.

## Diagrams

![Flowchart contrasting runtime boundary validation of unknown JSON (which checks fields and rejects invalid input) against an `as Order` assertion that skips runtime checks.](./assets/diagrams/type-erasure-and-runtime-schema-validation-picture-1.svg)

## Connections

- **Interactive lesson:** [Type erasure and runtime schema validation on Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation.md)
- **Previous in unit:** [Declaration files, ambient types, and module augmentation](./declaration-files-ambient-types-and-module-augmentation.md)
- **Builds on:** [Type predicates and assertion functions](../../typescript/functions-generics-and-inference/type-predicates-and-assertion-functions.md) — Writing a user-defined type guard with a `value is T` predicate (`isRecord`) to narrow `unknown` input to `Record<string, unknown>` before reading its fields.
- **Builds on:** [unknown, never, and strictNullChecks](../../typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md) — Typing decoded `JSON.parse` / `response.json()` payloads and `catch` errors as `unknown` instead of `any`, so property access requires narrowing first.
