---
id: 8289cf07-e31a-57f8-b27b-43dc8d5f8d2b
slug: static-types-with-typescript-intro
title: Static types with TypeScript
summary: TypeScript adds static type annotations (primitive types, interfaces, unions, and typed function
  signatures) on top of standard JavaScript syntax.
extractiveSummary: TypeScript adds static type annotations (primitive types, interfaces, unions, and typed
  function signatures) on top of standard JavaScript syntax.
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
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  requires: *id001
  references: []
  seeAlso:
  - react/routing-performance-and-tooling/vite-devtools-and-typescript
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Static types with TypeScript

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Asynchronous JavaScript and modules on [Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript adds static type annotations (primitive types, interfaces, unions, and typed function signatures) on top of standard JavaScript syntax. A type checker verifies values against those annotations before code runs, reporting mismatched property names, nullable accesses, or incompatible argument types, and then erases the annotations to emit plain JavaScript.

## Core Rule

Enable `strict` mode in TypeScript (and `noEmitOnError` when type errors should block output), narrow union types with `if` or `typeof` checks before reading specific fields, avoid `any`, and validate untrusted runtime data at API boundaries because types disappear after compilation.

## Key Steps

1. Annotate function parameters and public object shapes (`interface Item { name: string; price: number }`) while letting TypeScript infer local variables.
2. Model fallible operations with a discriminated union such as `type Result = { ok: true; value: number } | { ok: false; error: string }`.
3. Narrow a discriminated union with `if (result.ok)` so TypeScript knows `result.value` exists in the true branch and `result.error` exists in the else branch, and narrow a nullable union like `string | null` with `if (value !== null)` (or an early return on `if (value === null)`) before calling string methods.
4. Treat decoded JSON from `fetch` or `localStorage` as `unknown` and validate its shape at runtime before reading its fields.

## Watch Out

Writing `const data = (await res.json()) as User;` asserts a type without checking any field at runtime: if the server returns `{}` instead of a `User`, the code compiles without type errors and fails at runtime. Prefer `unknown` plus a runtime type guard, and avoid silencing diagnostics with `any`.

## Diagrams

![Left-to-right pipeline: app.ts enters Type check; Pass erases types to emit app.js; Errors report diagnostics and either stop emission under noEmitOnError or continue through Erase types to emit app.js by default.](./assets/diagrams/static-types-with-typescript-intro-picture-1.svg)

## Connections

- **Interactive lesson:** [Static types with TypeScript on Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md)
- **Previous in unit:** [ES modules and testing basics](./es-modules-and-testing-basics.md)
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Describing object property shapes and guarding optional or null fields
- **Builds on:** [Fetching APIs, CORS, and failures](../../javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures.md) — Validating external JSON returned by fetch at runtime boundaries
- **Comes back in:** [Vite, DevTools, and TypeScript](../../react/routing-performance-and-tooling/vite-devtools-and-typescript.md) — Typing React component props, DOM events, nullable state unions, and refs in TypeScript
- **Comes back in:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Building on static type annotations and compiler checks introduced at the end of JavaScript
